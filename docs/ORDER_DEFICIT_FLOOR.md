# Order deficit floor

A submit is refused when `deficit`, `orderDeficit`, or `clientDeficit` is present (`Order deficit is not supported` / `Order deficit alias is not supported` / `Client deficit alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order deficit, so a deficit intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderDeficitReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-deficit.test.ts` (no exchange, no secrets).
