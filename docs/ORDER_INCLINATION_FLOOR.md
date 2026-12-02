# Order inclination floor

A submit is refused when `inclination`, `orderInclination`, or `clientInclination` is present (`Order inclination is not supported` / `Order inclination alias is not supported` / `Client inclination alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order inclination, so an inclination intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderInclinationReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-inclination.test.ts` (no exchange, no secrets).
