# Order one-hundred-seventy-four floor

A submit is refused when `oneHundredSeventyFour`, `orderOneHundredSeventyFour`, or `clientOneHundredSeventyFour` is present (`Order one-hundred-seventy-four is not supported` / `Order one-hundred-seventy-four alias is not supported` / `Client one-hundred-seventy-four alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-seventy-four, so a one-hundred-seventy-four intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSeventyFourReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-seventy-four.test.ts` (no exchange, no secrets).
