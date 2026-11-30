# Order drill floor

A submit is refused when `drill`, `orderDrill`, or `clientDrill` is present (`Order drill is not supported` / `Order drill alias is not supported` / `Client drill alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order drill, so a drill intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderDrillReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-drill.test.ts` (no exchange, no secrets).
