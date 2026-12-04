# Order nightmare floor

A submit is refused when `nightmare`, `orderNightmare`, or `clientNightmare` is present (`Order nightmare is not supported` / `Order nightmare alias is not supported` / `Client nightmare alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order nightmare, so a nightmare intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderNightmareReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-nightmare.test.ts` (no exchange, no secrets).
