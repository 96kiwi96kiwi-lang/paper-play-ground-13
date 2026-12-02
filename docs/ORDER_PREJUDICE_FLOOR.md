# Order prejudice floor

A submit is refused when `prejudice`, `orderPrejudice`, or `clientPrejudice` is present (`Order prejudice is not supported` / `Order prejudice alias is not supported` / `Client prejudice alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order prejudice, so a prejudice intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPrejudiceReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-prejudice.test.ts` (no exchange, no secrets).
