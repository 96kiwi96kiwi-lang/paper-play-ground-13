# Order zero floor

A submit is refused when `zero`, `orderZero`, or `clientZero` is present (`Order zero is not supported` / `Order zero alias is not supported` / `Client zero alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order zero, so a zero intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderZeroReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-zero.test.ts` (no exchange, no secrets).
