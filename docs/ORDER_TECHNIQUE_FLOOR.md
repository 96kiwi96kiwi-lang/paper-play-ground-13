# Order technique floor

A submit is refused when `technique`, `orderTechnique`, or `clientTechnique` is present (`Order technique is not supported` / `Order technique alias is not supported` / `Client technique alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order technique, so a technique intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderTechniqueReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-technique.test.ts` (no exchange, no secrets).
