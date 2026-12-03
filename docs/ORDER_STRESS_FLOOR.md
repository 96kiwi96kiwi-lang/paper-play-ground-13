# Order stress floor

A submit is refused when `stress`, `orderStress`, or `clientStress` is present (`Order stress is not supported` / `Order stress alias is not supported` / `Client stress alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order stress, so a stress intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderStressReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-stress.test.ts` (no exchange, no secrets).
