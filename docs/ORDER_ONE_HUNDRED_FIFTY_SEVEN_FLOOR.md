# Order one-hundred-fifty-seven floor

A submit is refused when `oneHundredFiftySeven`, `orderOneHundredFiftySeven`, or `clientOneHundredFiftySeven` is present (`Order one-hundred-fifty-seven is not supported` / `Order one-hundred-fifty-seven alias is not supported` / `Client one-hundred-fifty-seven alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-fifty-seven, so a one-hundred-fifty-seven intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredFiftySevenReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-fifty-seven.test.ts` (no exchange, no secrets).
