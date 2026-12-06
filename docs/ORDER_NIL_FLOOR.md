# Order nil floor

A submit is refused when `nil`, `orderNil`, or `clientNil` is present (`Order nil is not supported` / `Order nil alias is not supported` / `Client nil alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order nil, so a nil intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderNilReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-nil.test.ts` (no exchange, no secrets).
