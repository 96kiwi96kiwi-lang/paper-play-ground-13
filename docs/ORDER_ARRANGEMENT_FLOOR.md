# Order arrangement floor

A submit is refused when `arrangement`, `orderArrangement`, or `clientArrangement` is present (`Order arrangement is not supported` / `Order arrangement alias is not supported` / `Client arrangement alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order arrangement, so an arrangement intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderArrangementReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-arrangement.test.ts` (no exchange, no secrets).
