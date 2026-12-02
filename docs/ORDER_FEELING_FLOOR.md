# Order feeling floor

A submit is refused when `feeling`, `orderFeeling`, or `clientFeeling` is present (`Order feeling is not supported` / `Order feeling alias is not supported` / `Client feeling alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order feeling, so a feeling intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderFeelingReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-feeling.test.ts` (no exchange, no secrets).
