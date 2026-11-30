# Order rehearsal floor

A submit is refused when `rehearsal`, `orderRehearsal`, or `clientRehearsal` is present (`Order rehearsal is not supported` / `Order rehearsal alias is not supported` / `Client rehearsal alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order rehearsal, so a rehearsal intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderRehearsalReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-rehearsal.test.ts` (no exchange, no secrets).
