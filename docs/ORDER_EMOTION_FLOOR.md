# Order emotion floor

A submit is refused when `emotion`, `orderEmotion`, or `clientEmotion` is present (`Order emotion is not supported` / `Order emotion alias is not supported` / `Client emotion alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order emotion, so an emotion intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderEmotionReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-emotion.test.ts` (no exchange, no secrets).
