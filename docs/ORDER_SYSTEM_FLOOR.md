# Order system floor

A submit is refused when `system`, `orderSystem`, or `clientSystem` is present (`Order system is not supported` / `Order system alias is not supported` / `Client system alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order system, so a system intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderSystemReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-system.test.ts` (no exchange, no secrets).
