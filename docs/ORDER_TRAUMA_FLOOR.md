# Order trauma floor

A submit is refused when `trauma`, `orderTrauma`, or `clientTrauma` is present (`Order trauma is not supported` / `Order trauma alias is not supported` / `Client trauma alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order trauma, so a trauma intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderTraumaReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-trauma.test.ts` (no exchange, no secrets).
