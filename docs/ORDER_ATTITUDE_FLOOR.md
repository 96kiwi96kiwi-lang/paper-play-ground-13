# Order attitude floor

A submit is refused when `attitude`, `orderAttitude`, or `clientAttitude` is present (`Order attitude is not supported` / `Order attitude alias is not supported` / `Client attitude alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order attitude, so an attitude intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAttitudeReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-attitude.test.ts` (no exchange, no secrets).
