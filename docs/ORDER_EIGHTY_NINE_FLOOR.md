# Order eighty-nine floor

A submit is refused when `eightyNine`, `orderEightyNine`, or `clientEightyNine` is present (`Order eighty-nine is not supported` / `Order eighty-nine alias is not supported` / `Client eighty-nine alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order eightyNine, so an eightyNine intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderEightyNineReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-eighty-nine.test.ts` (no exchange, no secrets).
