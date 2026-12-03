# Order fear floor

A submit is refused when `fear`, `orderFear`, or `clientFear` is present (`Order fear is not supported` / `Order fear alias is not supported` / `Client fear alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order fear, so a fear intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderFearReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-fear.test.ts` (no exchange, no secrets).
