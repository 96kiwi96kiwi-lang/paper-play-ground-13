# Order density floor

A submit is refused when `density`, `orderDensity`, or `clientDensity` is present (`Order density is not supported` / `Order density alias is not supported` / `Client density alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order density, so a density intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderDensityReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-density.test.ts` (no exchange, no secrets).
