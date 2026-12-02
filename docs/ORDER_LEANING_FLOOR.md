# Order leaning floor

A submit is refused when `leaning`, `orderLeaning`, or `clientLeaning` is present (`Order leaning is not supported` / `Order leaning alias is not supported` / `Client leaning alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order leaning, so a leaning intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderLeaningReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-leaning.test.ts` (no exchange, no secrets).
