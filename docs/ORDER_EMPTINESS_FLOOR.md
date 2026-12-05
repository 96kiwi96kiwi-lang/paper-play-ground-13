# Order emptiness floor

A submit is refused when `emptiness`, `orderEmptiness`, or `clientEmptiness` is present (`Order emptiness is not supported` / `Order emptiness alias is not supported` / `Client emptiness alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order emptiness, so an emptiness intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderEmptinessReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-emptiness.test.ts` (no exchange, no secrets).
