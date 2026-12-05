# Order dearth floor

A submit is refused when `dearth`, `orderDearth`, or `clientDearth` is present (`Order dearth is not supported` / `Order dearth alias is not supported` / `Client dearth alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order dearth, so a dearth intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderDearthReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-dearth.test.ts` (no exchange, no secrets).
