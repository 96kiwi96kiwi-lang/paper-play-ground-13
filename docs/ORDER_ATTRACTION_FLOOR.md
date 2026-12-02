# Order attraction floor

A submit is refused when `attraction`, `orderAttraction`, or `clientAttraction` is present (`Order attraction is not supported` / `Order attraction alias is not supported` / `Client attraction alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order attraction, so an attraction intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAttractionReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-attraction.test.ts` (no exchange, no secrets).
