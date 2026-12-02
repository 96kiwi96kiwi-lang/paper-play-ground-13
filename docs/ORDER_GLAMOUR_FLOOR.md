# Order glamour floor

A submit is refused when `glamour`, `orderGlamour`, or `clientGlamour` is present (`Order glamour is not supported` / `Order glamour alias is not supported` / `Client glamour alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order glamour, so a glamour intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderGlamourReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-glamour.test.ts` (no exchange, no secrets).
