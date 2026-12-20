# Order one-hundred-sixty-one floor

A submit is refused when `oneHundredSixtyOne`, `orderOneHundredSixtyOne`, or `clientOneHundredSixtyOne` is present (`Order one-hundred-sixty-one is not supported` / `Order one-hundred-sixty-one alias is not supported` / `Client one-hundred-sixty-one alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-sixty-one, so a one-hundred-sixty-one intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSixtyOneReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-sixty-one.test.ts` (no exchange, no secrets).
