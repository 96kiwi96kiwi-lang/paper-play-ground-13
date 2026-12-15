import { orderOneHundredEightReason } from "./order-one-hundred-eight";
import { orderOneHundredSevenReason } from "./order-one-hundred-seven";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import type { RiskState } from "@/lib/risk";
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

export class OrderManager {
  private seen: unknown[] = [];

  constructor(private adapter: ExchangeAdapter) {}

  seenOrders() {
    return this.seen;
  }

  async submit(
    order: Record<string, unknown> & { symbol: string; side: string; amount: number; type: string },
    riskState: RiskState,
  ): Promise<{ ok: boolean; reason?: string }> {
    const oneHundredEightReason = orderOneHundredEightReason(
      order.oneHundredEight,
      order.orderOneHundredEight,
      order.clientOneHundredEight,
    );
    if (oneHundredEightReason) {
      return { ok: false, reason: oneHundredEightReason };
    }

    const oneHundredSevenReason = orderOneHundredSevenReason(
      order.oneHundredSeven,
      order.orderOneHundredSeven,
      order.clientOneHundredSeven,
    );
    if (oneHundredSevenReason) {
      return { ok: false, reason: oneHundredSevenReason };
    }

    const oneHundredSixReason = orderOneHundredSixReason(
      order.oneHundredSix,
      order.orderOneHundredSix,
      order.clientOneHundredSix,
    );
    if (oneHundredSixReason) {
      return { ok: false, reason: oneHundredSixReason };
    }

    const oneHundredFiveReason = orderOneHundredFiveReason(
      order.oneHundredFive,
      order.orderOneHundredFive,
      order.clientOneHundredFive,
    );
    if (oneHundredFiveReason) {
      return { ok: false, reason: oneHundredFiveReason };
    }

    const oneHundredFourReason = orderOneHundredFourReason(
      order.oneHundredFour,
      order.orderOneHundredFour,
      order.clientOneHundredFour,
    );
    if (oneHundredFourReason) {
      return { ok: false, reason: oneHundredFourReason };
    }

    const oneHundredThreeReason = orderOneHundredThreeReason(
      order.oneHundredThree,
      order.orderOneHundredThree,
      order.clientOneHundredThree,
    );
    if (oneHundredThreeReason) {
      return { ok: false, reason: oneHundredThreeReason };
    }

    const oneHundredTwoReason = orderOneHundredTwoReason(
      order.oneHundredTwo,
      order.orderOneHundredTwo,
      order.clientOneHundredTwo,
    );
    if (oneHundredTwoReason) {
      return { ok: false, reason: oneHundredTwoReason };
    }

    const oneHundredOneReason = orderOneHundredOneReason(
      order.oneHundredOne,
      order.orderOneHundredOne,
      order.clientOneHundredOne,
    );
    if (oneHundredOneReason) {
      return { ok: false, reason: oneHundredOneReason };
    }

    const oneHundredReason = orderOneHundredReason(
      order.oneHundred,
      order.orderOneHundred,
      order.clientOneHundred,
    );
    if (oneHundredReason) {
      return { ok: false, reason: oneHundredReason };
    }

    const ninetyNineReason = orderNinetyNineReason(
      order.ninetyNine,
      order.orderNinetyNine,
      order.clientNinetyNine,
    );
    if (ninetyNineReason) {
      return { ok: false, reason: ninetyNineReason };
    }

    const ninetyEightReason = orderNinetyEightReason(
      order.ninetyEight,
      order.orderNinetyEight,
      order.clientNinetyEight,
    );
    if (ninetyEightReason) {
      return { ok: false, reason: ninetyEightReason };
    }

    const ninetySevenReason = orderNinetySevenReason(
      order.ninetySeven,
      order.orderNinetySeven,
      order.clientNinetySeven,
    );
    if (ninetySevenReason) {
      return { ok: false, reason: ninetySevenReason };
    }

    const ninetySixReason = orderNinetySixReason(
      order.ninetySix,
      order.orderNinetySix,
      order.clientNinetySix,
    );
    if (ninetySixReason) {
      return { ok: false, reason: ninetySixReason };
    }

    const ninetyFiveReason = orderNinetyFiveReason(
      order.ninetyFive,
      order.orderNinetyFive,
      order.clientNinetyFive,
    );
    if (ninetyFiveReason) {
      return { ok: false, reason: ninetyFiveReason };
    }

    const ninetyFourReason = orderNinetyFourReason(
      order.ninetyFour,
      order.orderNinetyFour,
      order.clientNinetyFour,
    );
    if (ninetyFourReason) {
      return { ok: false, reason: ninetyFourReason };
    }

    const ninetyThreeReason = orderNinetyThreeReason(
      order.ninetyThree,
      order.orderNinetyThree,
      order.clientNinetyThree,
    );
    if (ninetyThreeReason) {
      return { ok: false, reason: ninetyThreeReason };
    }

    const ninetyTwoReason = orderNinetyTwoReason(
      order.ninetyTwo,
      order.orderNinetyTwo,
      order.clientNinetyTwo,
    );
    if (ninetyTwoReason) {
      return { ok: false, reason: ninetyTwoReason };
    }

    const ninetyOneReason = orderNinetyOneReason(
      order.ninetyOne,
      order.orderNinetyOne,
      order.clientNinetyOne,
    );
    if (ninetyOneReason) {
      return { ok: false, reason: ninetyOneReason };
    }

    const ninetyReason = orderNinetyReason(
      order.ninety,
      order.orderNinety,
      order.clientNinety,
    );
    if (ninetyReason) {
      return { ok: false, reason: ninetyReason };
    }

    const eightyNineReason = orderEightyNineReason(
      order.eightyNine,
      order.orderEightyNine,
      order.clientEightyNine,
    );
    if (eightyNineReason) {
      return { ok: false, reason: eightyNineReason };
    }

    const eightyEightReason = orderEightyEightReason(
      order.eightyEight,
      order.orderEightyEight,
      order.clientEightyEight,
    );
    if (eightyEightReason) {
      return { ok: false, reason: eightyEightReason };
    }

    const eightySevenReason = orderEightySevenReason(
      order.eightySeven,
      order.orderEightySeven,
      order.clientEightySeven,
    );
    if (eightySevenReason) {
      return { ok: false, reason: eightySevenReason };
    }

    const eightySixReason = orderEightySixReason(
      order.eightySix,
      order.orderEightySix,
      order.clientEightySix,
    );
    if (eightySixReason) {
      return { ok: false, reason: eightySixReason };
    }

    const eightyFiveReason = orderEightyFiveReason(
      order.eightyFive,
      order.orderEightyFive,
      order.clientEightyFive,
    );
    if (eightyFiveReason) {
      return { ok: false, reason: eightyFiveReason };
    }

    const eightyFourReason = orderEightyFourReason(
      order.eightyFour,
      order.orderEightyFour,
      order.clientEightyFour,
    );
    if (eightyFourReason) {
      return { ok: false, reason: eightyFourReason };
    }

    const eightyThreeReason = orderEightyThreeReason(
      order.eightyThree,
      order.orderEightyThree,
      order.clientEightyThree,
    );
    if (eightyThreeReason) {
      return { ok: false, reason: eightyThreeReason };
    }

    const eightyTwoReason = orderEightyTwoReason(
      order.eightyTwo,
      order.orderEightyTwo,
      order.clientEightyTwo,
    );
    if (eightyTwoReason) {
      return { ok: false, reason: eightyTwoReason };
    }

    const eightyOneReason = orderEightyOneReason(
      order.eightyOne,
      order.orderEightyOne,
      order.clientEightyOne,
    );
    if (eightyOneReason) {
      return { ok: false, reason: eightyOneReason };
    }

    const eightyReason = orderEightyReason(
      order.eighty,
      order.orderEighty,
      order.clientEighty,
    );
    if (eightyReason) {
      return { ok: false, reason: eightyReason };
    }

    const seventyNineReason = orderSeventyNineReason(
      order.seventyNine,
      order.orderSeventyNine,
      order.clientSeventyNine,
    );
    if (seventyNineReason) {
      return { ok: false, reason: seventyNineReason };
    }

    const seventyEightReason = orderSeventyEightReason(
      order.seventyEight,
      order.orderSeventyEight,
      order.clientSeventyEight,
    );
    if (seventyEightReason) {
      return { ok: false, reason: seventyEightReason };
    }

    const seventySevenReason = orderSeventySevenReason(
      order.seventySeven,
      order.orderSeventySeven,
      order.clientSeventySeven,
    );
    if (seventySevenReason) {
      return { ok: false, reason: seventySevenReason };
    }

    const seventySixReason = orderSeventySixReason(
      order.seventySix,
      order.orderSeventySix,
      order.clientSeventySix,
    );
    if (seventySixReason) {
      return { ok: false, reason: seventySixReason };
    }

    const seventyFiveReason = orderSeventyFiveReason(
      order.seventyFive,
      order.orderSeventyFive,
      order.clientSeventyFive,
    );
    if (seventyFiveReason) {
      return { ok: false, reason: seventyFiveReason };
    }

    const seventyFourReason = orderSeventyFourReason(
      order.seventyFour,
      order.orderSeventyFour,
      order.clientSeventyFour,
    );
    if (seventyFourReason) {
      return { ok: false, reason: seventyFourReason };
    }

    const seventyThreeReason = orderSeventyThreeReason(
      order.seventyThree,
      order.orderSeventyThree,
      order.clientSeventyThree,
    );
    if (seventyThreeReason) {
      return { ok: false, reason: seventyThreeReason };
    }

    const seventyTwoReason = orderSeventyTwoReason(
      order.seventyTwo,
      order.orderSeventyTwo,
      order.clientSeventyTwo,
    );
    if (seventyTwoReason) {
      return { ok: false, reason: seventyTwoReason };
    }

    const seventyOneReason = orderSeventyOneReason(
      order.seventyOne,
      order.orderSeventyOne,
      order.clientSeventyOne,
    );
    if (seventyOneReason) {
      return { ok: false, reason: seventyOneReason };
    }

    const seventyReason = orderSeventyReason(
      order.seventy,
      order.orderSeventy,
      order.clientSeventy,
    );
    if (seventyReason) {
      return { ok: false, reason: seventyReason };
    }

    const sixtyNineReason = orderSixtyNineReason(
      order.sixtyNine,
      order.orderSixtyNine,
      order.clientSixtyNine,
    );
    if (sixtyNineReason) {
      return { ok: false, reason: sixtyNineReason };
    }

    const sixtyEightReason = orderSixtyEightReason(
      order.sixtyEight,
      order.orderSixtyEight,
      order.clientSixtyEight,
    );
    if (sixtyEightReason) {
      return { ok: false, reason: sixtyEightReason };
    }

    const sixtySevenReason = orderSixtySevenReason(
      order.sixtySeven,
      order.orderSixtySeven,
      order.clientSixtySeven,
    );
    if (sixtySevenReason) {
      return { ok: false, reason: sixtySevenReason };
    }

    const sixtySixReason = orderSixtySixReason(
      order.sixtySix,
      order.orderSixtySix,
      order.clientSixtySix,
    );
    if (sixtySixReason) {
      return { ok: false, reason: sixtySixReason };
    }

    const sixtyFiveReason = orderSixtyFiveReason(
      order.sixtyFive,
      order.orderSixtyFive,
      order.clientSixtyFive,
    );
    if (sixtyFiveReason) {
      return { ok: false, reason: sixtyFiveReason };
    }

    const sixtyFourReason = orderSixtyFourReason(
      order.sixtyFour,
      order.orderSixtyFour,
      order.clientSixtyFour,
    );
    if (sixtyFourReason) {
      return { ok: false, reason: sixtyFourReason };
    }

    const sixtyThreeReason = orderSixtyThreeReason(
      order.sixtyThree,
      order.orderSixtyThree,
      order.clientSixtyThree,
    );
    if (sixtyThreeReason) {
      return { ok: false, reason: sixtyThreeReason };
    }

    const sixtyTwoReason = orderSixtyTwoReason(
      order.sixtyTwo,
      order.orderSixtyTwo,
      order.clientSixtyTwo,
    );
    if (sixtyTwoReason) {
      return { ok: false, reason: sixtyTwoReason };
    }

    const sixtyOneReason = orderSixtyOneReason(
      order.sixtyOne,
      order.orderSixtyOne,
      order.clientSixtyOne,
    );
    if (sixtyOneReason) {
      return { ok: false, reason: sixtyOneReason };
    }

    const sixtyReason = orderSixtyReason(
      order.sixty,
      order.orderSixty,
      order.clientSixty,
    );
    if (sixtyReason) {
      return { ok: false, reason: sixtyReason };
    }

    const fiftyNineReason = orderFiftyNineReason(
      order.fiftyNine,
      order.orderFiftyNine,
      order.clientFiftyNine,
    );
    if (fiftyNineReason) {
      return { ok: false, reason: fiftyNineReason };
    }

    const fiftyEightReason = orderFiftyEightReason(
      order.fiftyEight,
      order.orderFiftyEight,
      order.clientFiftyEight,
    );
    if (fiftyEightReason) {
      return { ok: false, reason: fiftyEightReason };
    }

    const fiftySevenReason = orderFiftySevenReason(
      order.fiftySeven,
      order.orderFiftySeven,
      order.clientFiftySeven,
    );
    if (fiftySevenReason) {
      return { ok: false, reason: fiftySevenReason };
    }

    const fiftySixReason = orderFiftySixReason(
      order.fiftySix,
      order.orderFiftySix,
      order.clientFiftySix,
    );
    if (fiftySixReason) {
      return { ok: false, reason: fiftySixReason };
    }

    const fiftyFiveReason = orderFiftyFiveReason(
      order.fiftyFive,
      order.orderFiftyFive,
      order.clientFiftyFive,
    );
    if (fiftyFiveReason) {
      return { ok: false, reason: fiftyFiveReason };
    }

    const fiftyFourReason = orderFiftyFourReason(
      order.fiftyFour,
      order.orderFiftyFour,
      order.clientFiftyFour,
    );
    if (fiftyFourReason) {
      return { ok: false, reason: fiftyFourReason };
    }

    const fiftyThreeReason = orderFiftyThreeReason(
      order.fiftyThree,
      order.orderFiftyThree,
      order.clientFiftyThree,
    );
    if (fiftyThreeReason) {
      return { ok: false, reason: fiftyThreeReason };
    }

    const fiftyTwoReason = orderFiftyTwoReason(
      order.fiftyTwo,
      order.orderFiftyTwo,
      order.clientFiftyTwo,
    );
    if (fiftyTwoReason) {
      return { ok: false, reason: fiftyTwoReason };
    }

    const fiftyOneReason = orderFiftyOneReason(
      order.fiftyOne,
      order.orderFiftyOne,
      order.clientFiftyOne,
    );
    if (fiftyOneReason) {
      return { ok: false, reason: fiftyOneReason };
    }

    const fiftyReason = orderFiftyReason(
      order.fifty,
      order.orderFifty,
      order.clientFifty,
    );
    if (fiftyReason) {
      return { ok: false, reason: fiftyReason };
    }

    const fortyNineReason = orderFortyNineReason(
      order.fortyNine,
      order.orderFortyNine,
      order.clientFortyNine,
    );
    if (fortyNineReason) {
      return { ok: false, reason: fortyNineReason };
    }

    const fortyEightReason = orderFortyEightReason(
      order.fortyEight,
      order.orderFortyEight,
      order.clientFortyEight,
    );
    if (fortyEightReason) {
      return { ok: false, reason: fortyEightReason };
    }

    const fortySevenReason = orderFortySevenReason(
      order.fortySeven,
      order.orderFortySeven,
      order.clientFortySeven,
    );
    if (fortySevenReason) {
      return { ok: false, reason: fortySevenReason };
    }

    const fortySixReason = orderFortySixReason(
      order.fortySix,
      order.orderFortySix,
      order.clientFortySix,
    );
    if (fortySixReason) {
      return { ok: false, reason: fortySixReason };
    }

    const fortyFiveReason = orderFortyFiveReason(
      order.fortyFive,
      order.orderFortyFive,
      order.clientFortyFive,
    );
    if (fortyFiveReason) {
      return { ok: false, reason: fortyFiveReason };
    }

    const fortyFourReason = orderFortyFourReason(
      order.fortyFour,
      order.orderFortyFour,
      order.clientFortyFour,
    );
    if (fortyFourReason) {
      return { ok: false, reason: fortyFourReason };
    }

    const fortyThreeReason = orderFortyThreeReason(
      order.fortyThree,
      order.orderFortyThree,
      order.clientFortyThree,
    );
    if (fortyThreeReason) {
      return { ok: false, reason: fortyThreeReason };
    }

    const fortyTwoReason = orderFortyTwoReason(
      order.fortyTwo,
      order.orderFortyTwo,
      order.clientFortyTwo,
    );
    if (fortyTwoReason) {
      return { ok: false, reason: fortyTwoReason };
    }

    const fortyOneReason = orderFortyOneReason(
      order.fortyOne,
      order.orderFortyOne,
      order.clientFortyOne,
    );
    if (fortyOneReason) {
      return { ok: false, reason: fortyOneReason };
    }

    const fortyReason = orderFortyReason(
      order.forty,
      order.orderForty,
      order.clientForty,
    );
    if (fortyReason) {
      return { ok: false, reason: fortyReason };
    }

    const thirtyNineReason = orderThirtyNineReason(
      order.thirtyNine,
      order.orderThirtyNine,
      order.clientThirtyNine,
    );
    if (thirtyNineReason) {
      return { ok: false, reason: thirtyNineReason };
    }

    // Placeholder for earlier floors; real path would continue to adapter after all checks.
    this.seen.push(order);
    return { ok: true };
  }
}
