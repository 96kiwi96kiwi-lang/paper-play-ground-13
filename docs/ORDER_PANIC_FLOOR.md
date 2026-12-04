# Order panic floor

A submit is refused when `panic`, `orderPanic`, or `clientPanic` is present (`Order panic is not supported` / `Order panic alias is not supported` / `Client panic alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order panic, so a panic intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPanicReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-panic.test.ts` (no exchange, no secrets).
