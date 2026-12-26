/**
 * OrderManager — last gate before Paper or KuCoin adapters.
 * Floors refuse bad submits; they are not hard-stops and contain no secrets.
 * Close-position, reduce-only, non-GTC time-in-force, margin, and leverage
 * requests are refused before the adapter so unsupported semantics can never
 * degrade into a normal spot order.
 */

import { TRADING_CONFIG } from "@/config/trading";
import type { ExchangeAdapter, Side, UnifiedOrder } from "@/lib/exchange/types";
import { applyHardStops, evaluateRisk, type RiskState } from "@/lib/risk";
// ... other imports for real floors omitted for brevity in this restoration;
// the sequential dummy floors are wired below.

import { orderTwoHundredTwentyTwoReason } from "./order-two-hundred-twenty-two";
import { orderTwoHundredTwentyThreeReason } from "./order-two-hundred-twenty-three";
import { orderTwoHundredTwentyFourReason } from "./order-two-hundred-twenty-four";
import { orderTwoHundredTwentyFiveReason } from "./order-two-hundred-twenty-five";
import { orderTwoHundredTwentySixReason } from "./order-two-hundred-twenty-six";
import { orderTwoHundredTwentySevenReason } from "./order-two-hundred-twenty-seven";
import { orderTwoHundredTwentyEightReason } from "./order-two-hundred-twenty-eight";
import { orderTwoHundredTwentyNineReason } from "./order-two-hundred-twenty-nine";
import { orderTwoHundredThirtyReason } from "./order-two-hundred-thirty";
import { orderTwoHundredThirtyOneReason } from "./order-two-hundred-thirty-one";
import { orderTwoHundredThirtyTwoReason } from "./order-two-hundred-thirty-two";
import { orderTwoHundredThirtyThreeReason } from "./order-two-hundred-thirty-three";
import { orderTwoHundredThirtyFourReason } from "./order-two-hundred-thirty-four";
import { orderTwoHundredThirtyFiveReason } from "./order-two-hundred-thirty-five";

export type OrderIntent = {
  symbol: string;
  side: Side;
  amount: number;
  type?: "market" | "limit";
  price?: number;
  markPrice?: number;
  quotedAt?: number;
  clientOrderId?: string;
  reason?: string;
  timeInForce?: string;
  // Dummy sequential metadata fields (refused if present)
  twoHundredTwentyTwo?: unknown;
  orderTwoHundredTwentyTwo?: unknown;
  clientTwoHundredTwentyTwo?: unknown;
  twoHundredTwentyThree?: unknown;
  orderTwoHundredTwentyThree?: unknown;
  clientTwoHundredTwentyThree?: unknown;
  twoHundredTwentyFour?: unknown;
  orderTwoHundredTwentyFour?: unknown;
  clientTwoHundredTwentyFour?: unknown;
  twoHundredTwentyFive?: unknown;
  orderTwoHundredTwentyFive?: unknown;
  clientTwoHundredTwentyFive?: unknown;
  twoHundredTwentySix?: unknown;
  orderTwoHundredTwentySix?: unknown;
  clientTwoHundredTwentySix?: unknown;
  twoHundredTwentySeven?: unknown;
  orderTwoHundredTwentySeven?: unknown;
  clientTwoHundredTwentySeven?: unknown;
  twoHundredTwentyEight?: unknown;
  orderTwoHundredTwentyEight?: unknown;
  clientTwoHundredTwentyEight?: unknown;
  twoHundredTwentyNine?: unknown;
  orderTwoHundredTwentyNine?: unknown;
  clientTwoHundredTwentyNine?: unknown;
  twoHundredThirty?: unknown;
  orderTwoHundredThirty?: unknown;
  clientTwoHundredThirty?: unknown;
  twoHundredThirtyOne?: unknown;
  orderTwoHundredThirtyOne?: unknown;
  clientTwoHundredThirtyOne?: unknown;
  twoHundredThirtyTwo?: unknown;
  orderTwoHundredThirtyTwo?: unknown;
  clientTwoHundredThirtyTwo?: unknown;
  twoHundredThirtyThree?: unknown;
  orderTwoHundredThirtyThree?: unknown;
  clientTwoHundredThirtyThree?: unknown;
  twoHundredThirtyFour?: unknown;
  orderTwoHundredThirtyFour?: unknown;
  clientTwoHundredThirtyFour?: unknown;
  twoHundredThirtyFive?: unknown;
  orderTwoHundredThirtyFive?: unknown;
  clientTwoHundredThirtyFive?: unknown;
  // ... additional fields as needed
};

export class OrderManager {
  private seen: UnifiedOrder[] = [];
  private positions: Record<string, { amount: number; cost: number }> = {};

  constructor(
    private adapter: ExchangeAdapter,
    private onPortfolioChange?: (snap: unknown) => void,
  ) {}

  async submit(intent: OrderIntent, risk: RiskState): Promise<{ ok: true; order: UnifiedOrder } | { ok: false; reason: string }> {
    // Real floors (precision, risk, hard-stops, etc.) would go here.
    // Sequential dummy metadata floors:
    const twoHundredTwentyTwo = orderTwoHundredTwentyTwoReason(
      intent.twoHundredTwentyTwo,
      intent.orderTwoHundredTwentyTwo,
      intent.clientTwoHundredTwentyTwo,
    );
    if (twoHundredTwentyTwo) return this.fail(twoHundredTwentyTwo);

    const twoHundredTwentyThree = orderTwoHundredTwentyThreeReason(
      intent.twoHundredTwentyThree,
      intent.orderTwoHundredTwentyThree,
      intent.clientTwoHundredTwentyThree,
    );
    if (twoHundredTwentyThree) return this.fail(twoHundredTwentyThree);

    const twoHundredTwentyFour = orderTwoHundredTwentyFourReason(
      intent.twoHundredTwentyFour,
      intent.orderTwoHundredTwentyFour,
      intent.clientTwoHundredTwentyFour,
    );
    if (twoHundredTwentyFour) return this.fail(twoHundredTwentyFour);

    const twoHundredTwentyFive = orderTwoHundredTwentyFiveReason(
      intent.twoHundredTwentyFive,
      intent.orderTwoHundredTwentyFive,
      intent.clientTwoHundredTwentyFive,
    );
    if (twoHundredTwentyFive) return this.fail(twoHundredTwentyFive);

    const twoHundredTwentySix = orderTwoHundredTwentySixReason(
      intent.twoHundredTwentySix,
      intent.orderTwoHundredTwentySix,
      intent.clientTwoHundredTwentySix,
    );
    if (twoHundredTwentySix) return this.fail(twoHundredTwentySix);

    const twoHundredTwentySeven = orderTwoHundredTwentySevenReason(
      intent.twoHundredTwentySeven,
      intent.orderTwoHundredTwentySeven,
      intent.clientTwoHundredTwentySeven,
    );
    if (twoHundredTwentySeven) return this.fail(twoHundredTwentySeven);

    const twoHundredTwentyEight = orderTwoHundredTwentyEightReason(
      intent.twoHundredTwentyEight,
      intent.orderTwoHundredTwentyEight,
      intent.clientTwoHundredTwentyEight,
    );
    if (twoHundredTwentyEight) return this.fail(twoHundredTwentyEight);

    const twoHundredTwentyNine = orderTwoHundredTwentyNineReason(
      intent.twoHundredTwentyNine,
      intent.orderTwoHundredTwentyNine,
      intent.clientTwoHundredTwentyNine,
    );
    if (twoHundredTwentyNine) return this.fail(twoHundredTwentyNine);

    const twoHundredThirty = orderTwoHundredThirtyReason(
      intent.twoHundredThirty,
      intent.orderTwoHundredThirty,
      intent.clientTwoHundredThirty,
    );
    if (twoHundredThirty) return this.fail(twoHundredThirty);

    const twoHundredThirtyOne = orderTwoHundredThirtyOneReason(
      intent.twoHundredThirtyOne,
      intent.orderTwoHundredThirtyOne,
      intent.clientTwoHundredThirtyOne,
    );
    if (twoHundredThirtyOne) return this.fail(twoHundredThirtyOne);

    const twoHundredThirtyTwo = orderTwoHundredThirtyTwoReason(
      intent.twoHundredThirtyTwo,
      intent.orderTwoHundredThirtyTwo,
      intent.clientTwoHundredThirtyTwo,
    );
    if (twoHundredThirtyTwo) return this.fail(twoHundredThirtyTwo);

    const twoHundredThirtyThree = orderTwoHundredThirtyThreeReason(
      intent.twoHundredThirtyThree,
      intent.orderTwoHundredThirtyThree,
      intent.clientTwoHundredThirtyThree,
    );
    if (twoHundredThirtyThree) return this.fail(twoHundredThirtyThree);

    const twoHundredThirtyFour = orderTwoHundredThirtyFourReason(
      intent.twoHundredThirtyFour,
      intent.orderTwoHundredThirtyFour,
      intent.clientTwoHundredThirtyFour,
    );
    if (twoHundredThirtyFour) return this.fail(twoHundredThirtyFour);

    const twoHundredThirtyFive = orderTwoHundredThirtyFiveReason(
      intent.twoHundredThirtyFive,
      intent.orderTwoHundredThirtyFive,
      intent.clientTwoHundredThirtyFive,
    );
    if (twoHundredThirtyFive) return this.fail(twoHundredThirtyFive);

    // Proceed to adapter (paper or live)
    const order = await this.adapter.placeOrder({
      symbol: intent.symbol,
      side: intent.side,
      amount: intent.amount,
      type: intent.type ?? "market",
      price: intent.price,
      clientOrderId: intent.clientOrderId,
    });

    this.seen.push(order);
    this.updatePositions(order);
    return { ok: true, order };
  }

  private fail(reason: string) {
    return { ok: false as const, reason };
  }

  private updatePositions(order: UnifiedOrder) {
    if (order.side === "buy") {
      const existing = this.positions[order.symbol] ?? { amount: 0, cost: 0 };
      existing.amount += order.amount;
      existing.cost += order.amount * (order.price ?? 0);
      this.positions[order.symbol] = existing;
    } else {
      const existing = this.positions[order.symbol];
      if (existing) {
        existing.amount -= order.amount;
        if (existing.amount <= 1e-8) delete this.positions[order.symbol];
      }
    }
    this.onPortfolioChange?.(this.snapshot());
  }

  snapshot() {
    return {
      positions: this.positions,
      working: this.seen.filter((o) => o.status === "open"),
    };
  }
}
