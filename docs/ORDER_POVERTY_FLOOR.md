# Order poverty floor

A submit is refused when `poverty`, `orderPoverty`, or `clientPoverty` is present (`Order poverty is not supported` / `Order poverty alias is not supported` / `Client poverty alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order poverty, so a poverty intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPovertyReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-poverty.test.ts` (no exchange, no secrets).
