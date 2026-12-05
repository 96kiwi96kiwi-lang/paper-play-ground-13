# Order loss floor

A submit is refused when `loss`, `orderLoss`, or `clientLoss` is present (`Order loss is not supported` / `Order loss alias is not supported` / `Client loss alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order loss, so a loss intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderLossReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-loss.test.ts` (no exchange, no secrets).
