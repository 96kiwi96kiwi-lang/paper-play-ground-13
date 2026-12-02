# Order practice floor

A submit is refused when `practice`, `orderPractice`, or `clientPractice` is present (`Order practice is not supported` / `Order practice alias is not supported` / `Client practice alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order practice, so a practice intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPracticeReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-practice.test.ts` (no exchange, no secrets).
