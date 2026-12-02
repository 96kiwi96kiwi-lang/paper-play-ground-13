# Order sentiment floor

A submit is refused when `sentiment`, `orderSentiment`, or `clientSentiment` is present (`Order sentiment is not supported` / `Order sentiment alias is not supported` / `Client sentiment alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order sentiment, so a sentiment intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderSentimentReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-sentiment.test.ts` (no exchange, no secrets).
