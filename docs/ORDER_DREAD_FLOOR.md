# Order dread floor

A submit is refused when `dread`, `orderDread`, or `clientDread` is present (`Order dread is not supported` / `Order dread alias is not supported` / `Client dread alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order dread, so a dread intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderDreadReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-dread.test.ts` (no exchange, no secrets).
