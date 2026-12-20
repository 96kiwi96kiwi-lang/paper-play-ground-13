# Order one-hundred-fifty-eight floor

A submit is refused when `oneHundredFiftyEight`, `orderOneHundredFiftyEight`, or `clientOneHundredFiftyEight` is present (`Order one-hundred-fifty-eight is not supported` / `Order one-hundred-fifty-eight alias is not supported` / `Client one-hundred-fifty-eight alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-fifty-eight, so a one-hundred-fifty-eight intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredFiftyEightReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-fifty-eight.test.ts` (no exchange, no secrets).
