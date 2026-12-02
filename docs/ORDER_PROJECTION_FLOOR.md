# Order projection floor

A submit is refused when `projection`, `orderProjection`, or `clientProjection` is present (`Order projection is not supported` / `Order projection alias is not supported` / `Client projection alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order projection, so a projection intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderProjectionReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-projection.test.ts` (no exchange, no secrets).
