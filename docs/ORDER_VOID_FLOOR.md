# Order void floor

A submit is refused when `void`, `orderVoid`, or `clientVoid` is present (`Order void is not supported` / `Order void alias is not supported` / `Client void alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order void, so a void intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderVoidReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-void.test.ts` (no exchange, no secrets).
