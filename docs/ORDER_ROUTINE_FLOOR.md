# Order routine floor

A submit is refused when `routine`, `orderRoutine`, or `clientRoutine` is present (`Order routine is not supported` / `Order routine alias is not supported` / `Client routine alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order routine, so a routine intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderRoutineReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-routine.test.ts` (no exchange, no secrets).
