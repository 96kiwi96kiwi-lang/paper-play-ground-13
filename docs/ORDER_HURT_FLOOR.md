# Order hurt floor

A submit is refused when `hurt`, `orderHurt`, or `clientHurt` is present (`Order hurt is not supported` / `Order hurt alias is not supported` / `Client hurt alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order hurt, so a hurt intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderHurtReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-hurt.test.ts` (no exchange, no secrets).
