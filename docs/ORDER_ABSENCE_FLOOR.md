# Order absence floor

A submit is refused when `absence`, `orderAbsence`, or `clientAbsence` is present (`Order absence is not supported` / `Order absence alias is not supported` / `Client absence alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order absence, so an absence intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAbsenceReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-absence.test.ts` (no exchange, no secrets).
