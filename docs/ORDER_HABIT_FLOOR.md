# Order habit floor

A submit is refused when `habit`, `orderHabit`, or `clientHabit` is present (`Order habit is not supported` / `Order habit alias is not supported` / `Client habit alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order habit, so a habit intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderHabitReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-habit.test.ts` (no exchange, no secrets).
