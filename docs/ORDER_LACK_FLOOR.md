# Order lack floor

A submit is refused when `lack`, `orderLack`, or `clientLack` is present (`Order lack is not supported` / `Order lack alias is not supported` / `Client lack alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order lack, so a lack intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderLackReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-lack.test.ts` (no exchange, no secrets).
