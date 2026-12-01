# Order aspect floor

A submit is refused when `aspect`, `orderAspect`, or `clientAspect` is present (`Order aspect is not supported` / `Order aspect alias is not supported` / `Client aspect alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order aspect, so an aspect intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAspectReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-aspect.test.ts` (no exchange, no secrets).
