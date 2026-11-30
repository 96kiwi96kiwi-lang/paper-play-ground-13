# Order viewpoint floor

A submit is refused when `viewpoint`, `orderViewpoint`, or `clientViewpoint` is present (`Order viewpoint is not supported` / `Order viewpoint alias is not supported` / `Client viewpoint alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order viewpoint, so a viewpoint intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderViewpointReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-viewpoint.test.ts` (no exchange, no secrets).
