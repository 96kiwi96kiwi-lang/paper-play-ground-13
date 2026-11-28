# Order layout floor

A submit is refused when `layout`, `orderLayout`, or `clientLayout` is present (`Order layout is not supported` / `Order layout alias is not supported` / `Client layout alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order layout, so a layout intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderLayoutReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-layout.test.ts` (no exchange, no secrets).
