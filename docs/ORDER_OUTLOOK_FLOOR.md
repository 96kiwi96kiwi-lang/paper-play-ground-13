# Order outlook floor

A submit is refused when `outlook`, `orderOutlook`, or `clientOutlook` is present (`Order outlook is not supported` / `Order outlook alias is not supported` / `Client outlook alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order outlook, so an outlook intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOutlookReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-outlook.test.ts` (no exchange, no secrets).
