# Order bias floor

A submit is refused when `bias`, `orderBias`, or `clientBias` is present (`Order bias is not supported` / `Order bias alias is not supported` / `Client bias alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order bias, so a bias intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderBiasReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-bias.test.ts` (no exchange, no secrets).
