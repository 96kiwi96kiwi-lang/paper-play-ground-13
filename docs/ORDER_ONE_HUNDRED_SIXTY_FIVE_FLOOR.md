# Order one-hundred-sixty-five floor

A submit is refused when `oneHundredSixtyFive`, `orderOneHundredSixtyFive`, or `clientOneHundredSixtyFive` is present (`Order one-hundred-sixty-five is not supported` / `Order one-hundred-sixty-five alias is not supported` / `Client one-hundred-sixty-five alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-sixty-five, so a one-hundred-sixty-five intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSixtyFiveReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-sixty-five.test.ts` (no exchange, no secrets).
