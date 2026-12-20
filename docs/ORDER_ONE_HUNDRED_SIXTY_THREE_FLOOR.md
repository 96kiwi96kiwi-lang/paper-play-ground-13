# Order one-hundred-sixty-three floor

A submit is refused when `oneHundredSixtyThree`, `orderOneHundredSixtyThree`, or `clientOneHundredSixtyThree` is present (`Order one-hundred-sixty-three is not supported` / `Order one-hundred-sixty-three alias is not supported` / `Client one-hundred-sixty-three alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-sixty-three, so a one-hundred-sixty-three intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSixtyThreeReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-sixty-three.test.ts` (no exchange, no secrets).
