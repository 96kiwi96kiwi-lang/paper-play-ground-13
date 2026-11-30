# Order prospect floor

A submit is refused when `prospect`, `orderProspect`, or `clientProspect` is present (`Order prospect is not supported` / `Order prospect alias is not supported` / `Client prospect alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order prospect, so a prospect intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderProspectReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-prospect.test.ts` (no exchange, no secrets).
