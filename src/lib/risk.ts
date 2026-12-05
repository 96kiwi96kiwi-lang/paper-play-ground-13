/**
 * Central risk engine
 * Called before every potential order (paper or live).
 *
 * Hour 5: daily loss, max drawdown, and losing streak HARD-STOP the bot.
 * Network errors, partial fills, and price gaps are first-class risk events.
 * Daily trade cap refuses further submits without setting haltReason.
 * minCashReserveUsd refuses buys that would drain cash below the reserve.
 * Price gap hard-stop uses risk.priceGapLimitPct from TRADING_CONFIG.
 *
 * Hour 17: after an operator clears a halt, a short cooldown is applied so
 * the bot does not immediately re-submit. The cooldown is not a halt and
 * does not require another operator action.
 */

import { TRADING_CONFIG } from "@/config/trading";
import { notifyHardStop } from "@/lib/hard-stop-hook";

export type HardStopReason =
  | "daily_loss_limit"
  | "max_drawdown"
  | "losing_streak"
  | "price_gap"
  | "network_errors"
  | "daily_trade_cap"
  | "cash_reserve"
  | "manual"
  | string;

export interface RiskState {
  portfolioValue: number;
  cash: number;
  openPositionsCount: number;
  dailyPnlPct: number;
  drawdownPct: number;
  losingStreak: number;
  cooldownUntil: number | null;
  haltReason: string | null;
  /** Consecutive exchange/network failures */
  networkErrorStreak?: number;
  /** Last observed mid/last price per symbol */
  lastPrices?: Record<string, number>;
  /** Accepted submits on tradesDayKey (UTC date). */
  tradesToday?: number;
  /** YYYY-MM-DD UTC bucket for tradesToday. */
  tradesDayKey?: string;
}

export interface RiskDecision {
  allowed: boolean;
  reason: string;
  suggestedSizeUsd?: number;
  hardStop?: boolean;
  code?: HardStopReason;
}

export type RiskLogEntry = {
  ts: number;
  symbol?: string;
  side?: "buy" | "sell";
  allowed: boolean;
  hardStop: boolean;
  reason: string;
  code?: string;
  snapshot: Pick<
    RiskState,
    | "dailyPnlPct"
    | "drawdownPct"
    | "losingStreak"
    | "haltReason"
    | "openPositionsCount"
    | "portfolioValue"
    | "tradesToday"
  >;
};

const riskLog: RiskLogEntry[] = [];
const MAX_LOG = 200;

/** Consecutive network failures that hard-stop the bot. */
export const NETWORK_ERROR_HARD_STOP = 5;

/** Relative price jump limit (decimal), kept as a public invariant for tests and callers. */
export const PRICE_GAP_LIMIT = TRADING_CONFIG.risk.priceGapLimitPct / 100;

/** Short cooldown applied after an operator clears a halt (ms). */
export const POST_CLEAR_COOLDOWN_MS = 60_000;

/** Relative price jump limit from config (decimal). */
function priceGapLimit(): number {
  return PRICE_GAP_LIMIT;
}

export function utcDayKey(now = Date.now()): string {
  return new Date(now).toISOString().slice(0, 10);
}

/** Reset tradesToday when the UTC day rolls. */
export function rollDailyTradeWindow(state: RiskState, now = Date.now()): RiskState {
  const key = utcDayKey(now);
  if (state.tradesDayKey !== key) {
    state.tradesDayKey = key;
    state.tradesToday = 0;
  }
  if (state.tradesToday == null) state.tradesToday = 0;
  return state;
}

/** Count an accepted submit against the daily cap. */
export function recordAcceptedTrade(state: RiskState, now = Date.now()): RiskState {
  rollDailyTradeWindow(state, now);
  state.tradesToday = (state.tradesToday ?? 0) + 1;
  return state;
}

function logDecision(entry: Omit<RiskLogEntry, "ts">): void {
  riskLog.push({ ...entry, ts: Date.now() });
  if (riskLog.length > MAX_LOG) riskLog.splice(0, riskLog.length - MAX_LOG);
  const tag = entry.hardStop ? "HARD-STOP" : entry.allowed ? "ALLOW" : "BLOCK";
  console.info(
    `[risk] ${tag} ${entry.side ?? "-"} ${entry.symbol ?? "-"} — ${entry.reason}` +
      ` | daily=${entry.snapshot.dailyPnlPct.toFixed(2)}% dd=${entry.snapshot.drawdownPct.toFixed(2)}%` +
      ` streak=${entry.snapshot.losingStreak} trades=${entry.snapshot.tradesToday ?? 0}` +
      ` halt=${entry.snapshot.haltReason ?? "none"}`,
  );
}

export function getRiskLog(): RiskLogEntry[] {
  return [...riskLog];
}

export function clearRiskLog(): void {
  riskLog.length = 0;
}

/**
 * Operator acknowledgement of a halt.
 * Clears haltReason and count-based streaks that would instantly re-fire.
 * Sets a short cooldown so the bot does not immediately resume trading.
 * Does not reset daily PnL or drawdown — those still hard-stop if still breached.
 * Does not enable live mode.
 */
export function clearHalt(state: RiskState, now = Date.now()): RiskState {
  state.haltReason = null;
  state.losingStreak = 0;
  state.networkErrorStreak = 0;
  state.cooldownUntil = now + POST_CLEAR_COOLDOWN_MS;
  logDecision({
    allowed: true,
    hardStop: false,
    reason: `Operator cleared halt; cooldown ${POST_CLEAR_COOLDOWN_MS / 1000}s`,
    code: "manual",
    snapshot: snap(state),
  });
  return state;
}

export function isNetworkError(err: unknown): boolean {
  if (!err) return false;
  const msg = err instanceof Error ? err.message : String(err);
  const name = err instanceof Error ? err.name : "";
  return (
    /network|timeout|ECONN|ENOTFOUND|EAI_AGAIN|fetch failed|socket|429|503|502|504/i.test(msg) ||
    name === "AbortError" ||
    name === "TimeoutError"
  );
}

export function classifyPriceGap(
  previous: number | undefined,
  current: number,
): { gap: boolean; pct: number } {
  if (!previous || previous <= 0 || current <= 0) return { gap: false, pct: 0 };
  const pct = (current - previous) / previous;
  const limit = priceGapLimit();
  return { gap: Math.abs(pct) >= limit, pct };
}

/** Persist the latest mark so the next applyHardStops can detect a gap. */
export function recordLastPrice(state: RiskState, symbol: string, price: number): RiskState {
  if (!(price > 0) || !symbol) return state;
  if (!state.lastPrices) state.lastPrices = {};
  state.lastPrices[symbol] = price;
  return state;
}

function halt(state: RiskState, reason: string, code: HardStopReason, symbol?: string): RiskState {
  state.haltReason = reason;
  logDecision({
    allowed: false,
    hardStop: true,
    reason,
    code,
    symbol,
    snapshot: snap(state),
  });
  notifyHardStop({ reason, code });
  return state;
}

/**
 * Mutate state: if a hard-stop condition is true, set haltReason so every
 * later evaluateRisk() refuses until an operator clears the halt.
 * When a currentPrice is supplied, store it on lastPrices even if a gap halt
 * fires — otherwise the next tick (or a cleared halt) has no baseline.
 */
export function applyHardStops(
  state: RiskState,
  currentPrice?: { symbol: string; price: number },
): RiskState {
  const { risk } = TRADING_CONFIG;

  rollDailyTradeWindow(state);

  if (state.haltReason) {
    if (currentPrice) recordLastPrice(state, currentPrice.symbol, currentPrice.price);
    return state;
  }

  if (state.dailyPnlPct <= risk.dailyLossLimitPct) {
    return halt(
      state,
      `HARD-STOP daily loss limit (${state.dailyPnlPct.toFixed(2)}% ≤ ${risk.dailyLossLimitPct}%)`,
      "daily_loss_limit",
    );
  }

  if (state.drawdownPct <= risk.maxDrawdownPct) {
    return halt(
      state,
      `HARD-STOP max drawdown (${state.drawdownPct.toFixed(2)}% ≤ ${risk.maxDrawdownPct}%)`,
      "max_drawdown",
    );
  }

  if (state.losingStreak >= risk.losingStreakHardStop) {
    return halt(state, `HARD-STOP losing streak ${state.losingStreak}`, "losing_streak");
  }

  if ((state.networkErrorStreak ?? 0) >= NETWORK_ERROR_HARD_STOP) {
    return halt(
      state,
      `HARD-STOP network error streak ${state.networkErrorStreak}`,
      "network_errors",
    );
  }

  if (currentPrice) {
    const prev = state.lastPrices?.[currentPrice.symbol];
    const { gap, pct } = classifyPriceGap(prev, currentPrice.price);
    recordLastPrice(state, currentPrice.symbol, currentPrice.price);
    if (gap) {
      return halt(
        state,
        `HARD-STOP price gap on ${currentPrice.symbol} (${(pct * 100).toFixed(2)}% ≥ ${risk.priceGapLimitPct}%)`,
        "price_gap",
        currentPrice.symbol,
      );
    }
  }

  return state;
}

export function recordNetworkOutcome(state: RiskState, err: unknown | null): RiskState {
  if (err && isNetworkError(err)) {
    state.networkErrorStreak = (state.networkErrorStreak ?? 0) + 1;
    applyHardStops(state);
  } else if (!err) {
    state.networkErrorStreak = 0;
  }
  return state;
}

export function recordPartialFill(filled: number, amount: number): void {
  const pct = amount > 0 ? filled / amount : 0;
  console.info(
    `[risk] PARTIAL FILL accepted filled=${filled} / ${amount} (${(pct * 100).toFixed(1)}%) — portfolio will update only filled qty`,
  );
}

function snap(state: RiskState): RiskLogEntry["snapshot"] {
  return {
    dailyPnlPct: state.dailyPnlPct,
    drawdownPct: state.drawdownPct,
    losingStreak: state.losingStreak,
    haltReason: state.haltReason,
    openPositionsCount: state.openPositionsCount,
    portfolioValue: state.portfolioValue,
    tradesToday: state.tradesToday ?? 0,
  };
}

export function evaluateRisk(state: RiskState, side: "buy" | "sell", symbol: string): RiskDecision {
  const { risk } = TRADING_CONFIG;
  const now = Date.now();

  applyHardStops(state);

  const finish = (decision: RiskDecision): RiskDecision => {
    logDecision({
      symbol,
      side,
      allowed: decision.allowed,
      hardStop: Boolean(decision.hardStop || state.haltReason),
      reason: decision.reason,
      code: decision.code,
      snapshot: snap(state),
    });
    return decision;
  };

  if (state.haltReason) {
    return finish({
      allowed: false,
      hardStop: true,
      reason: `Halted: ${state.haltReason}`,
      code: "manual",
    });
  }

  if (state.cooldownUntil && now < state.cooldownUntil) {
    const remaining = Math.ceil((state.cooldownUntil - now) / 1000);
    return finish({ allowed: false, reason: `Cooldown ${remaining}s remaining` });
  }

  if ((state.tradesToday ?? 0) >= risk.maxDailyTrades) {
    return finish({
      allowed: false,
      code: "daily_trade_cap",
      reason: `Daily trade cap reached (${state.tradesToday}/${risk.maxDailyTrades})`,
    });
  }

  if (state.dailyPnlPct <= risk.dailyLossLimitPct) {
    return finish({
      allowed: false,
      hardStop: true,
      code: "daily_loss_limit",
      reason: `Daily loss limit hit (${state.dailyPnlPct.toFixed(1)}%)`,
    });
  }

  if (state.drawdownPct <= risk.maxDrawdownPct) {
    return finish({
      allowed: false,
      hardStop: true,
      code: "max_drawdown",
      reason: `Max drawdown reached (${state.drawdownPct.toFixed(1)}%)`,
    });
  }

  if (state.losingStreak >= risk.losingStreakHardStop) {
    return finish({
      allowed: false,
      hardStop: true,
      code: "losing_streak",
      reason: `Losing streak ${state.losingStreak} – hard stop`,
    });
  }

  if (side === "buy" && state.openPositionsCount >= risk.maxOpenPositions) {
    return finish({
      allowed: false,
      reason: `Max open positions (${risk.maxOpenPositions}) reached`,
    });
  }

  if (side === "buy") {
    const reserve = risk.minCashReserveUsd;
    const spendable = Math.max(0, state.cash - reserve);
    if (spendable < 10) {
      return finish({
        allowed: false,
        code: "cash_reserve",
        reason: `Cash reserve floor ($${reserve}) — spendable $${spendable.toFixed(2)}`,
      });
    }

    const target = state.portfolioValue * risk.tradeSizePct;
    const maxByCash = spendable * 0.98;
    const size = Math.min(target, maxByCash, state.portfolioValue * risk.maxPositionPct);

    if (size < 10) {
      return finish({ allowed: false, reason: "Position size too small (< $10)" });
    }

    return finish({
      allowed: true,
      reason: "Risk checks passed",
      suggestedSizeUsd: size,
    });
  }

  return finish({ allowed: true, reason: "Risk checks passed" });
}
