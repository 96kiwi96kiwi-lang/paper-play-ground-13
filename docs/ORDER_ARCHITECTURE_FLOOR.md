# Order architecture floor

A submit is refused when `architecture`, `orderArchitecture`, or `clientArchitecture` is present (`Order architecture is not supported` / `Order architecture alias is not supported` / `Client architecture alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order architecture, so an architecture intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderArchitectureReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-architecture.test.ts` (no exchange, no secrets).
