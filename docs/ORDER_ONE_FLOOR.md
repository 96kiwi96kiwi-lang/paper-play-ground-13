# Order one floor

A submit is refused when `one`, `orderOne`, or `clientOne` is present (`Order one is not supported` / `Order one alias is not supported` / `Client one alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one, so a one intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. One is present and is refused.

`OrderManager.submit` calls `orderOneReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one.test.ts` (no exchange, no secrets).
