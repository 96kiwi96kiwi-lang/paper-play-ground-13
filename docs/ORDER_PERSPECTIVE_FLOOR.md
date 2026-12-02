# Order perspective floor

A submit is refused when `perspective`, `orderPerspective`, or `clientPerspective` is present (`Order perspective is not supported` / `Order perspective alias is not supported` / `Client perspective alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order perspective, so a perspective intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPerspectiveReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-perspective.test.ts` (no exchange, no secrets).
