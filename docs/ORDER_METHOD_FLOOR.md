# Order method floor

A submit is refused when `method`, `orderMethod`, or `clientMethod` is present (`Order method is not supported` / `Order method alias is not supported` / `Client method alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order method, so a method intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderMethodReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-method.test.ts` (no exchange, no secrets).
