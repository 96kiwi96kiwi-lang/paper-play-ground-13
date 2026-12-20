# Order one-hundred-sixty-eight floor

A submit is refused when `oneHundredSixtyEight`, `orderOneHundredSixtyEight`, or `clientOneHundredSixtyEight` is present (`Order one-hundred-sixty-eight is not supported` / `Order one-hundred-sixty-eight alias is not supported` / `Client one-hundred-sixty-eight alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-sixty-eight, so a one-hundred-sixty-eight intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSixtyEightReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-sixty-eight.test.ts` (no exchange, no secrets).
