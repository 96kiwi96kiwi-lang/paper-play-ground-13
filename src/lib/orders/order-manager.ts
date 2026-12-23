import { TRADING_CONFIG } from "@/config/trading";
import { excessAmountDecimalsReason } from "./amount-precision";
import type { ExchangeAdapter, UnifiedOrder } from "@/lib/exchange/types";
import type { RiskState } from "@/lib/risk";
import { orderTwoHundredTwoReason } from "./order-two-hundred-two";
import { orderTwoHundredOneReason } from "./order-two-hundred-one";
import { orderTwoHundredReason } from "./order-two-hundred";
import { orderOneHundredNinetyNineReason } from "./order-one-hundred-ninety-nine";
import { orderOneHundredNinetyEightReason } from "./order-one-hundred-ninety-eight";
import { orderOneHundredNinetySevenReason } from "./order-one-hundred-ninety-seven";
import { orderOneHundredNinetySixReason } from "./order-one-hundred-ninety-six";
import { orderOneHundredNinetyFiveReason } from "./order-one-hundred-ninety-five";
import { orderOneHundredNinetyFourReason } from "./order-one-hundred-ninety-four";
import { orderOneHundredNinetyThreeReason } from "./order-one-hundred-ninety-three";
import { orderOneHundredNinetyTwoReason } from "./order-one-hundred-ninety-two";

export type SubmitResult = {
  ok: boolean;
  reason?: string;
  order?: UnifiedOrder;
};

export class OrderManager {
  private seen: UnifiedOrder[] = [];
  private positions = new Map<string, number>();

  constructor(private adapter: ExchangeAdapter) {}

  seenOrders() {
    return this.seen;
  }

  /** Used by bot-engine for inventory clamps. Tracks local fills. */
  positionAmount(symbol: string): number {
    return this.positions.get(symbol) ?? 0;
  }

  /** Best-effort stale cancel. Paper adapter has no resting limits. */
  async cancelStaleOpenOrders(): Promise<void> {
    try {
      const open = await this.adapter.fetchOpenOrders();
      const cutoff = Date.now() - TRADING_CONFIG.orders.staleOpenOrderMs;
      for (const o of open) {
        if (o.timestamp < cutoff) {
          await this.adapter.cancelOrder(o.id, o.symbol);
        }
      }
    } catch {
      // Non-fatal; paper path has nothing to cancel.
    }
  }

  async submit(
    order: Record<string, unknown> & {
      symbol: string;
      side: string;
      amount: number;
      type: string;
      price?: number;
      clientOrderId?: string;
    },
    riskState: RiskState,
  ): Promise<SubmitResult> {
    // Hard-stop enforcement (shared paper/live)
    if (riskState.haltReason) {
      return { ok: false, reason: `Halted: ${riskState.haltReason}` };
    }
    if (riskState.cooldownUntil && Date.now() < riskState.cooldownUntil) {
      const remaining = Math.ceil((riskState.cooldownUntil - Date.now()) / 1000);
      return { ok: false, reason: `Cooldown ${remaining}s remaining` };
    }

    // Dummy metadata floors (continuity with prior hours)
    const metaChecks = [
      orderTwoHundredTwoReason(order.twoHundredTwo, order.orderTwoHundredTwo, order.clientTwoHundredTwo),
      orderTwoHundredOneReason(order.twoHundredOne, order.orderTwoHundredOne, order.clientTwoHundredOne),
      orderTwoHundredReason(order.twoHundred, order.orderTwoHundred, order.clientTwoHundred),
      orderOneHundredNinetyNineReason(order.oneHundredNinetyNine, order.orderOneHundredNinetyNine, order.clientOneHundredNinetyNine),
      orderOneHundredNinetyEightReason(order.oneHundredNinetyEight, order.orderOneHundredNinetyEight, order.clientOneHundredNinetyEight),
      orderOneHundredNinetySevenReason(order.oneHundredNinetySeven, order.orderOneHundredNinetySeven, order.clientOneHundredNinetySeven),
      orderOneHundredNinetySixReason(order.oneHundredNinetySix, order.orderOneHundredNinetySix, order.clientOneHundredNinetySix),
      orderOneHundredNinetyFiveReason(order.oneHundredNinetyFive, order.orderOneHundredNinetyFive, order.clientOneHundredNinetyFive),
      orderOneHundredNinetyFourReason(order.oneHundredNinetyFour, order.orderOneHundredNinetyFour, order.clientOneHundredNinetyFour),
      orderOneHundredNinetyThreeReason(order.oneHundredNinetyThree, order.orderOneHundredNinetyThree, order.clientOneHundredNinetyThree),
      orderOneHundredNinetyTwoReason(order.oneHundredNinetyTwo, order.orderOneHundredNinetyTwo, order.clientOneHundredNinetyTwo),
    ];

    for (const reason of metaChecks) {
      if (reason) return { ok: false, reason };
    }

    // Amount precision floor
    const precisionReason = excessAmountDecimalsReason(order.amount, TRADING_CONFIG.orders.maxAmountDecimals ?? 8);
    if (precisionReason) return { ok: false, reason: precisionReason };

    // Proceed to adapter (paper or live)
    try {
      const result = await this.adapter.createOrder(order);
      if (result) {
        this.seen.push(result);
        // Simple position tracking for paper
        const qty = order.side === "buy" ? order.amount : -order.amount;
        this.positions.set(order.symbol, (this.positions.get(order.symbol) ?? 0) + qty);
      }
      return { ok: true, order: result };
    } catch (e) {
      return { ok: false, reason: e instanceof Error ? e.message : "Order failed" };
    }
  }
}
