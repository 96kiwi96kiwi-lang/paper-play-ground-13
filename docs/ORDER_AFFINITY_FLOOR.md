# Order affinity floor

A submit is refused when `affinity`, `orderAffinity`, or `clientAffinity` is present (`Order affinity is not supported` / `Order affinity alias is not supported` / `Client affinity alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order affinity, so an affinity intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAffinityReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-affinity.test.ts` (no exchange, no secrets).
