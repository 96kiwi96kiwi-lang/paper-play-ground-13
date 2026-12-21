# Order one-hundred-seventy-one floor

A submit is refused when `oneHundredSeventyOne`, `orderOneHundredSeventyOne`, or `clientOneHundredSeventyOne` is present (`Order one-hundred-seventy-one is not supported` / `Order one-hundred-seventy-one alias is not supported` / `Client one-hundred-seventy-one alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-seventy-one, so a one-hundred-seventy-one intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSeventyOneReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-seventy-one.test.ts` (no exchange, no secrets).
