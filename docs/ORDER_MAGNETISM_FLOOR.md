# Order magnetism floor

A submit is refused when `magnetism`, `orderMagnetism`, or `clientMagnetism` is present (`Order magnetism is not supported` / `Order magnetism alias is not supported` / `Client magnetism alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order magnetism, so a magnetism intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderMagnetismReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-magnetism.test.ts` (no exchange, no secrets).
