/**
 * Heartbeat / stalled-tick watchdog.
 * Records last successful bot tick so operators can tell if the loop died.
 * Does not place or cancel orders by itself.
 *
 * Alerts re-fire while the stall continues (every half threshold) and include
 * the last known symbol/action so operators can see where the loop stopped.
 * Fresh heartbeats reset the alert timer.
 */

import { TRADING_CONFIG } from "@/config/trading";
import { loadBotState, saveBotState } from "./persist";
import { emitHardStopAlert } from "./alerts";
import { getRuntimeMode } from "./trading-mode";

export type BotHeartbeat = {
  at: number;
  symbol?: string;
  action?: string;
  hardStopped?: boolean;
};

let lastAlertAt = 0;

export function recordBotHeartbeat(
  partial: Omit<BotHeartbeat, "at"> & { at?: number },
): BotHeartbeat {
  const beat: BotHeartbeat = {
    at: partial.at ?? Date.now(),
    symbol: partial.symbol,
    action: partial.action,
    hardStopped: partial.hardStopped,
  };
  saveBotState({ lastHeartbeat: beat });
  // Fresh tick clears the re-alert window so the next stall alerts immediately.
  lastAlertAt = 0;
  return beat;
}

export function getBotHeartbeat(): BotHeartbeat | null {
  return loadBotState().lastHeartbeat ?? null;
}

export function heartbeatAgeMs(now = Date.now()): number | null {
  const beat = getBotHeartbeat();
  if (!beat?.at) return null;
  return Math.max(0, now - beat.at);
}

export function isHeartbeatStale(now = Date.now()): boolean {
  const age = heartbeatAgeMs(now);
  if (age == null) return false;
  return age >= TRADING_CONFIG.orders.staleHeartbeatMs;
}

/** Re-alert interval while the stall persists (half the configured threshold). */
function reAlertIntervalMs(): number {
  return Math.max(30_000, Math.floor(TRADING_CONFIG.orders.staleHeartbeatMs / 2));
}

/**
 * If the last tick is older than the configured window, emit an alert.
 * While the stall continues, re-alert every half-threshold so operators are not
 * left with a single one-shot message.
 * Safe to call from health checks. Does not halt trading by itself.
 */
export async function checkStaleHeartbeat(now = Date.now()): Promise<{
  stale: boolean;
  ageMs: number | null;
  heartbeat: BotHeartbeat | null;
}> {
  const heartbeat = getBotHeartbeat();
  const ageMs = heartbeatAgeMs(now);
  const stale = isHeartbeatStale(now);

  if (stale && now - lastAlertAt > reAlertIntervalMs()) {
    lastAlertAt = now;
    const last = heartbeat
      ? ` last=${heartbeat.symbol ?? "?"}/${heartbeat.action ?? "?"}${heartbeat.hardStopped ? " (hard-stopped)" : ""}`
      : "";
    await emitHardStopAlert({
      at: now,
      reason: `WATCHDOG: no bot tick for ${Math.round((ageMs ?? 0) / 1000)}s (threshold ${TRADING_CONFIG.orders.staleHeartbeatMs / 1000}s)${last}`,
      code: "stale_heartbeat",
      mode: getRuntimeMode(),
    });
  } else if (!stale) {
    lastAlertAt = 0;
  }

  return { stale, ageMs, heartbeat };
}
