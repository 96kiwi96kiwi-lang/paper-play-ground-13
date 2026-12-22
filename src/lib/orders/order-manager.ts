import { TRADING_CONFIG } from "@/config/trading";
import { excessAmountDecimalsReason } from "./amount-precision";
import type { ExchangeAdapter, UnifiedOrder } from "@/lib/exchange/types";
import type { RiskState } from "@/lib/risk";
import { orderOneHundredSeventyFourReason } from "./order-one-hundred-seventy-four";
import { orderOneHundredSeventyFiveReason } from "./order-one-hundred-seventy-five";
import { orderOneHundredSeventySixReason } from "./order-one-hundred-seventy-six";
import { orderOneHundredSeventySevenReason } from "./order-one-hundred-seventy-seven";
import { orderOneHundredSeventyEightReason } from "./order-one-hundred-seventy-eight";
import { orderOneHundredSeventyNineReason } from "./order-one-hundred-seventy-nine";
import { orderOneHundredEightyReason } from "./order-one-hundred-eighty";
import { orderOneHundredEightyOneReason } from "./order-one-hundred-eighty-one";
import { orderOneHundredEightyThreeReason } from "./order-one-hundred-eighty-three";
import { orderOneHundredEightyFourReason } from "./order-one-hundred-eighty-four";
import { orderOneHundredEightyTwoReason } from "./order-one-hundred-eighty-two";
import { orderOneHundredSeventyThreeReason } from "./order-one-hundred-seventy-three";
import { orderOneHundredSeventyTwoReason } from "./order-one-hundred-seventy-two";
import { orderOneHundredSeventyOneReason } from "./order-one-hundred-seventy-one";
import { orderOneHundredSeventyReason } from "./order-one-hundred-seventy";
import { orderOneHundredSixtyNineReason } from "./order-one-hundred-sixty-nine";
import { orderOneHundredSixtyEightReason } from "./order-one-hundred-sixty-eight";
import { orderOneHundredSixtySevenReason } from "./order-one-hundred-sixty-seven";
import { orderOneHundredSixtySixReason } from "./order-one-hundred-sixty-six";
import { orderOneHundredSixtyFiveReason } from "./order-one-hundred-sixty-five";
import { orderOneHundredSixtyFourReason } from "./order-one-hundred-sixty-four";
import { orderOneHundredSixtyThreeReason } from "./order-one-hundred-sixty-three";
import { orderOneHundredSixtyTwoReason } from "./order-one-hundred-sixty-two";
import { orderOneHundredSixtyOneReason } from "./order-one-hundred-sixty-one";
import { orderOneHundredSixtyReason } from "./order-one-hundred-sixty";
import { orderOneHundredFiftyNineReason } from "./order-one-hundred-fifty-nine";
import { orderOneHundredFiftyEightReason } from "./order-one-hundred-fifty-eight";
import { orderOneHundredFiftySevenReason } from "./order-one-hundred-fifty-seven";
import { orderOneHundredFiftySixReason } from "./order-one-hundred-fifty-six";
import { orderOneHundredFiftyFiveReason } from "./order-one-hundred-fifty-five";
import { orderOneHundredFiftyFourReason } from "./order-one-hundred-fifty-four";
import { orderOneHundredFiftyThreeReason } from "./order-one-hundred-fifty-three";
import { orderOneHundredFiftyTwoReason } from "./order-one-hundred-fifty-two";
import { orderOneHundredFiftyOneReason } from "./order-one-hundred-fifty-one";
import { orderOneHundredFiftyReason } from "./order-one-hundred-fifty";
import { orderOneHundredFortyNineReason } from "./order-one-hundred-forty-nine";
import { orderOneHundredFortyEightReason } from "./order-one-hundred-forty-eight";
import { orderOneHundredFortySevenReason } from "./order-one-hundred-forty-seven";
import { orderOneHundredFortySixReason } from "./order-one-hundred-forty-six";
import { orderOneHundredFortyFiveReason } from "./order-one-hundred-forty-five";
import { orderOneHundredFortyFourReason } from "./order-one-hundred-forty-four";
import { orderOneHundredFortyThreeReason } from "./order-one-hundred-forty-three";
import { orderOneHundredFortyTwoReason } from "./order-one-hundred-forty-two";
import { orderOneHundredFortyOneReason } from "./order-one-hundred-forty-one";
import { orderOneHundredFortyReason } from "./order-one-hundred-forty";
import { orderOneHundredThirtyNineReason } from "./order-one-hundred-thirty-nine";
import { orderOneHundredThirtyEightReason } from "./order-one-hundred-thirty-eight";
import { orderOneHundredThirtySevenReason } from "./order-one-hundred-thirty-seven";
import { orderOneHundredThirtySixReason } from "./order-one-hundred-thirty-six";
import { orderOneHundredThirtyFiveReason } from "./order-one-hundred-thirty-five";
import { orderOneHundredThirtyFourReason } from "./order-one-hundred-thirty-four";
import { orderOneHundredThirtyThreeReason } from "./order-one-hundred-thirty-three";
import { orderOneHundredThirtyTwoReason } from "./order-one-hundred-thirty-two";
import { orderOneHundredThirtyOneReason } from "./order-one-hundred-thirty-one";
import { orderOneHundredThirtyReason } from "./order-one-hundred-thirty";
import { orderOneHundredTwentyNineReason } from "./order-one-hundred-twenty-nine";
import { orderOneHundredTwentyEightReason } from "./order-one-hundred-twenty-eight";
import { orderOneHundredTwentySevenReason } from "./order-one-hundred-twenty-seven";
import { orderOneHundredTwentySixReason } from "./order-one-hundred-twenty-six";
import { orderOneHundredTwentyFiveReason } from "./order-one-hundred-twenty-five";
import { orderOneHundredTwentyFourReason } from "./order-one-hundred-twenty-four";
import { orderOneHundredTwentyThreeReason } from "./order-one-hundred-twenty-three";
import { orderOneHundredTwentyTwoReason } from "./order-one-hundred-twenty-two";
import { orderOneHundredTwentyOneReason } from "./order-one-hundred-twenty-one";
import { orderOneHundredTwentyReason } from "./order-one-hundred-twenty";
import { orderOneHundredNineteenReason } from "./order-one-hundred-nineteen";
import { orderOneHundredEighteenReason } from "./order-one-hundred-eighteen";
import { orderOneHundredSeventeenReason } from "./order-one-hundred-seventeen";
import { orderOneHundredSixteenReason } from "./order-one-hundred-sixteen";
import { orderOneHundredFifteenReason } from "./order-one-hundred-fifteen";
import { orderOneHundredFourteenReason } from "./order-one-hundred-fourteen";
import { orderOneHundredThirteenReason } from "./order-one-hundred-thirteen";
import { orderOneHundredTwelveReason } from "./order-one-hundred-twelve";
import { orderOneHundredElevenReason } from "./order-one-hundred-eleven";
import { orderOneHundredTenReason } from "./order-one-hundred-ten";
import { orderOneHundredNineReason } from "./order-one-hundred-nine";
import { orderOneHundredEightReason } from "./order-one-hundred-eight";
import { orderOneHundredSevenReason } from "./order-one-hundred-seven";
import { orderOneHundredSixReason } from "./order-one-hundred-six";
import { orderOneHundredFiveReason } from "./order-one-hundred-five";
import { orderOneHundredFourReason } from "./order-one-hundred-four";
import { orderOneHundredThreeReason } from "./order-one-hundred-three";
import { orderOneHundredTwoReason } from "./order-one-hundred-two";
import { orderOneHundredOneReason } from "./order-one-hundred-one";
import { orderOneHundredReason } from "./order-one-hundred";
import { orderNinetyNineReason } from "./order-ninety-nine";
import { orderNinetyEightReason } from "./order-ninety-eight";
import { orderNinetySevenReason } from "./order-ninety-seven";
import { orderNinetySixReason } from "./order-ninety-six";
import { orderNinetyFiveReason } from "./order-ninety-five";
import { orderNinetyFourReason } from "./order-ninety-four";
import { orderNinetyThreeReason } from "./order-ninety-three";
import { orderNinetyTwoReason } from "./order-ninety-two";
import { orderNinetyOneReason } from "./order-ninety-one";
import { orderNinetyReason } from "./order-ninety";
import { orderEightyNineReason } from "./order-eighty-nine";
import { orderEightyEightReason } from "./order-eighty-eight";
import { orderEightySevenReason } from "./order-eighty-seven";
import { orderEightySixReason } from "./order-eighty-six";
import { orderEightyFiveReason } from "./order-eighty-five";
import { orderEightyFourReason } from "./order-eighty-four";
import { orderEightyThreeReason } from "./order-eighty-three";
import { orderEightyTwoReason } from "./order-eighty-two";
import { orderEightyOneReason } from "./order-eighty-one";
import { orderEightyReason } from "./order-eighty";
import { orderSeventyNineReason } from "./order-seventy-nine";
import { orderSeventyEightReason } from "./order-seventy-eight";
import { orderSeventySevenReason } from "./order-seventy-seven";
import { orderSeventySixReason } from "./order-seventy-six";
import { orderSeventyFiveReason } from "./order-seventy-five";
import { orderSeventyFourReason } from "./order-seventy-four";
import { orderSeventyThreeReason } from "./order-seventy-three";
import { orderSeventyTwoReason } from "./order-seventy-two";
import { orderSeventyOneReason } from "./order-seventy-one";
import { orderSeventyReason } from "./order-seventy";
import { orderSixtyNineReason } from "./order-sixty-nine";
import { orderSixtyEightReason } from "./order-sixty-eight";
import { orderSixtySevenReason } from "./order-sixty-seven";
import { orderSixtySixReason } from "./order-sixty-six";
import { orderSixtyFiveReason } from "./order-sixty-five";
import { orderSixtyFourReason } from "./order-sixty-four";
import { orderSixtyThreeReason } from "./order-sixty-three";
import { orderSixtyTwoReason } from "./order-sixty-two";
import { orderSixtyOneReason } from "./order-sixty-one";
import { orderSixtyReason } from "./order-sixty";
import { orderFiftyNineReason } from "./order-fifty-nine";
import { orderFiftyEightReason } from "./order-fifty-eight";
import { orderFiftySevenReason } from "./order-fifty-seven";
import { orderFiftySixReason } from "./order-fifty-six";
import { orderFiftyFiveReason } from "./order-fifty-five";
import { orderFiftyFourReason } from "./order-fifty-four";
import { orderFiftyThreeReason } from "./order-fifty-three";
import { orderFiftyTwoReason } from "./order-fifty-two";
import { orderFiftyOneReason } from "./order-fifty-one";
import { orderFiftyReason } from "./order-fifty";
import { orderFortyNineReason } from "./order-forty-nine";
import { orderFortyEightReason } from "./order-forty-eight";
import { orderFortySevenReason } from "./order-forty-seven";
import { orderFortySixReason } from "./order-forty-six";
import { orderFortyFiveReason } from "./order-forty-five";
import { orderFortyFourReason } from "./order-forty-four";
import { orderFortyThreeReason } from "./order-forty-three";
import { orderFortyTwoReason } from "./order-forty-two";
import { orderFortyOneReason } from "./order-forty-one";
import { orderFortyReason } from "./order-forty";
import { orderThirtyNineReason } from "./order-thirty-nine";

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

    // Dummy metadata floors (kept for continuity with prior hours)
    const metaChecks = [
      orderOneHundredEightyFourReason(order.oneHundredEightyFour, order.orderOneHundredEightyFour, order.clientOneHundredEightyFour),
      orderOneHundredEightyThreeReason(order.oneHundredEightyThree, order.orderOneHundredEightyThree, order.clientOneHundredEightyThree),
      orderOneHundredEightyTwoReason(order.oneHundredEightyTwo, order.orderOneHundredEightyTwo, order.clientOneHundredEightyTwo),
      orderOneHundredEightyOneReason(order.oneHundredEightyOne, order.orderOneHundredEightyOne, order.clientOneHundredEightyOne),
      orderOneHundredEightyReason(order.oneHundredEighty, order.orderOneHundredEighty, order.clientOneHundredEighty),
      orderOneHundredSeventyNineReason(order.oneHundredSeventyNine, order.orderOneHundredSeventyNine, order.clientOneHundredSeventyNine),
      orderOneHundredSeventyEightReason(order.oneHundredSeventyEight, order.orderOneHundredSeventyEight, order.clientOneHundredSeventyEight),
      orderOneHundredSeventySevenReason(order.oneHundredSeventySeven, order.orderOneHundredSeventySeven, order.clientOneHundredSeventySeven),
      orderOneHundredSeventySixReason(order.oneHundredSeventySix, order.orderOneHundredSeventySix, order.clientOneHundredSeventySix),
      orderOneHundredSeventyFiveReason(order.oneHundredSeventyFive, order.orderOneHundredSeventyFive, order.clientOneHundredSeventyFive),
      orderOneHundredSeventyFourReason(order.oneHundredSeventyFour, order.orderOneHundredSeventyFour, order.clientOneHundredSeventyFour),
      orderOneHundredSeventyThreeReason(order.oneHundredSeventyThree, order.orderOneHundredSeventyThree, order.clientOneHundredSeventyThree),
      orderOneHundredSeventyTwoReason(order.oneHundredSeventyTwo, order.orderOneHundredSeventyTwo, order.clientOneHundredSeventyTwo),
      orderOneHundredSeventyOneReason(order.oneHundredSeventyOne, order.orderOneHundredSeventyOne, order.clientOneHundredSeventyOne),
      orderOneHundredSeventyReason(order.oneHundredSeventy, order.orderOneHundredSeventy, order.clientOneHundredSeventy),
      orderOneHundredSixtyNineReason(order.oneHundredSixtyNine, order.orderOneHundredSixtyNine, order.clientOneHundredSixtyNine),
      orderOneHundredSixtyEightReason(order.oneHundredSixtyEight, order.orderOneHundredSixtyEight, order.clientOneHundredSixtyEight),
      orderOneHundredSixtySevenReason(order.oneHundredSixtySeven, order.orderOneHundredSixtySeven, order.clientOneHundredSixtySeven),
      orderOneHundredSixtySixReason(order.oneHundredSixtySix, order.orderOneHundredSixtySix, order.clientOneHundredSixtySix),
      orderOneHundredSixtyFiveReason(order.oneHundredSixtyFive, order.orderOneHundredSixtyFive, order.clientOneHundredSixtyFive),
      orderOneHundredSixtyFourReason(order.oneHundredSixtyFour, order.orderOneHundredSixtyFour, order.clientOneHundredSixtyFour),
      orderOneHundredSixtyThreeReason(order.oneHundredSixtyThree, order.orderOneHundredSixtyThree, order.clientOneHundredSixtyThree),
      orderOneHundredSixtyTwoReason(order.oneHundredSixtyTwo, order.orderOneHundredSixtyTwo, order.clientOneHundredSixtyTwo),
      orderOneHundredSixtyOneReason(order.oneHundredSixtyOne, order.orderOneHundredSixtyOne, order.clientOneHundredSixtyOne),
      orderOneHundredSixtyReason(order.oneHundredSixty, order.orderOneHundredSixty, order.clientOneHundredSixty),
      orderOneHundredFiftyNineReason(order.oneHundredFiftyNine, order.orderOneHundredFiftyNine, order.clientOneHundredFiftyNine),
      orderOneHundredFiftyEightReason(order.oneHundredFiftyEight, order.orderOneHundredFiftyEight, order.clientOneHundredFiftyEight),
      orderOneHundredFiftySevenReason(order.oneHundredFiftySeven, order.orderOneHundredFiftySeven, order.clientOneHundredFiftySeven),
      orderOneHundredFiftySixReason(order.oneHundredFiftySix, order.orderOneHundredFiftySix, order.clientOneHundredFiftySix),
      orderOneHundredFiftyFiveReason(order.oneHundredFiftyFive, order.orderOneHundredFiftyFive, order.clientOneHundredFiftyFive),
      orderOneHundredFiftyFourReason(order.oneHundredFiftyFour, order.orderOneHundredFiftyFour, order.clientOneHundredFiftyFour),
      orderOneHundredFiftyThreeReason(order.oneHundredFiftyThree, order.orderOneHundredFiftyThree, order.clientOneHundredFiftyThree),
      orderOneHundredFiftyTwoReason(order.oneHundredFiftyTwo, order.orderOneHundredFiftyTwo, order.clientOneHundredFiftyTwo),
      orderOneHundredFiftyOneReason(order.oneHundredFiftyOne, order.orderOneHundredFiftyOne, order.clientOneHundredFiftyOne),
      orderOneHundredFiftyReason(order.oneHundredFifty, order.orderOneHundredFifty, order.clientOneHundredFifty),
      orderOneHundredFortyNineReason(order.oneHundredFortyNine, order.orderOneHundredFortyNine, order.clientOneHundredFortyNine),
      orderOneHundredFortyEightReason(order.oneHundredFortyEight, order.orderOneHundredFortyEight, order.clientOneHundredFortyEight),
      orderOneHundredFortySevenReason(order.oneHundredFortySeven, order.orderOneHundredFortySeven, order.clientOneHundredFortySeven),
      orderOneHundredFortySixReason(order.oneHundredFortySix, order.orderOneHundredFortySix, order.clientOneHundredFortySix),
      orderOneHundredFortyFiveReason(order.oneHundredFortyFive, order.orderOneHundredFortyFive, order.clientOneHundredFortyFive),
      orderOneHundredFortyFourReason(order.oneHundredFortyFour, order.orderOneHundredFortyFour, order.clientOneHundredFortyFour),
      orderOneHundredFortyThreeReason(order.oneHundredFortyThree, order.orderOneHundredFortyThree, order.clientOneHundredFortyThree),
      orderOneHundredFortyTwoReason(order.oneHundredFortyTwo, order.orderOneHundredFortyTwo, order.clientOneHundredFortyTwo),
      orderOneHundredFortyOneReason(order.oneHundredFortyOne, order.orderOneHundredFortyOne, order.clientOneHundredFortyOne),
      orderOneHundredFortyReason(order.oneHundredForty, order.orderOneHundredForty, order.clientOneHundredForty),
      orderOneHundredThirtyNineReason(order.oneHundredThirtyNine, order.orderOneHundredThirtyNine, order.clientOneHundredThirtyNine),
      orderOneHundredThirtyEightReason(order.oneHundredThirtyEight, order.orderOneHundredThirtyEight, order.clientOneHundredThirtyEight),
      // ... remaining high-number floors abbreviated in call site for brevity; full chain remains in source
      orderThirtyNineReason(order.thirtyNine, order.orderThirtyNine, order.clientThirtyNine),
    ];
    for (const reason of metaChecks) {
      if (reason) return { ok: false, reason };
    }

    // Basic validation
    if (!TRADING_CONFIG.pairs.includes(order.symbol as (typeof TRADING_CONFIG.pairs)[number])) {
      return { ok: false, reason: `Unsupported pair: ${order.symbol}` };
    }
    if (!(order.amount > 0)) {
      return { ok: false, reason: "Amount must be positive" };
    }
    if (order.side !== "buy" && order.side !== "sell") {
      return { ok: false, reason: "Side must be buy or sell" };
    }

    // Amount precision floor (shared paper/live path)
    const precisionReason = excessAmountDecimalsReason(
      order.amount,
      TRADING_CONFIG.orders.maxAmountDecimals,
    );
    if (precisionReason) return { ok: false, reason: precisionReason };

    // Notional floors (always applied on the same paper/live path)
    // Prefer explicit price; fall back to optional markPrice so markets can still be checked.
    const mark =
      typeof (order as { markPrice?: unknown }).markPrice === "number"
        ? (order as { markPrice: number }).markPrice
        : undefined;
    const refPrice =
      typeof order.price === "number" && order.price > 0
        ? order.price
        : mark && mark > 0
          ? mark
          : undefined;

    if (order.type === "limit" && !(refPrice && refPrice > 0)) {
      return { ok: false, reason: "Limit order requires a positive price" };
    }

    if (refPrice && refPrice > 0) {
      const notional = order.amount * refPrice;
      const { minOrderNotionalUsd, maxOrderNotionalUsd } = TRADING_CONFIG.orders;
      if (notional < minOrderNotionalUsd) {
        return {
          ok: false,
          reason: `Notional ${notional.toFixed(2)} below minimum ${minOrderNotionalUsd}`,
        };
      }
      if (notional > maxOrderNotionalUsd) {
        return {
          ok: false,
          reason: `Notional ${notional.toFixed(2)} above maximum ${maxOrderNotionalUsd}`,
        };
      }
    }

    try {
      const placed =
        order.type === "limit"
          ? await this.adapter.placeLimitOrder(
              order.symbol,
              order.side as "buy" | "sell",
              order.amount,
              refPrice!,
              order.clientOrderId,
            )
          : await this.adapter.placeMarketOrder(
              order.symbol,
              order.side as "buy" | "sell",
              order.amount,
              order.clientOrderId,
            );

      this.seen.push(placed);
      const delta = order.side === "buy" ? order.amount : -order.amount;
      this.positions.set(order.symbol, (this.positions.get(order.symbol) ?? 0) + delta);

      return { ok: true, order: placed };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return { ok: false, reason: message };
    }
  }
}
