# Order opinion floor

A submit is refused when `opinion`, `orderOpinion`, or `clientOpinion` is present (`Order opinion is not supported` / `Order opinion alias is not supported` / `Client opinion alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order opinion, so an opinion intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOpinionReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-opinion.test.ts` (no exchange, no secrets).
