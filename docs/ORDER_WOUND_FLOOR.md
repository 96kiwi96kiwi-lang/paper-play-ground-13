# Order wound floor

A submit is refused when `wound`, `orderWound`, or `clientWound` is present (`Order wound is not supported` / `Order wound alias is not supported` / `Client wound alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order wound, so a wound intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderWoundReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-wound.test.ts` (no exchange, no secrets).
