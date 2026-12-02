# Order propensity floor

A submit is refused when `propensity`, `orderPropensity`, or `clientPropensity` is present (`Order propensity is not supported` / `Order propensity alias is not supported` / `Client propensity alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order propensity, so a propensity intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPropensityReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-propensity.test.ts` (no exchange, no secrets).
