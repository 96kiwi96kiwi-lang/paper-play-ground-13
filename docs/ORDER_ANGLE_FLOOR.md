# Order angle floor

A submit is refused when `angle`, `orderAngle`, or `clientAngle` is present (`Order angle is not supported` / `Order angle alias is not supported` / `Client angle alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order angle, so an angle intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAngleReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-angle.test.ts` (no exchange, no secrets).
