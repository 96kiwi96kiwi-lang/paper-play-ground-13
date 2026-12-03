# Order appeal floor

A submit is refused when `appeal`, `orderAppeal`, or `clientAppeal` is present (`Order appeal is not supported` / `Order appeal alias is not supported` / `Client appeal alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order appeal, so an appeal intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAppealReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-appeal.test.ts` (no exchange, no secrets).
