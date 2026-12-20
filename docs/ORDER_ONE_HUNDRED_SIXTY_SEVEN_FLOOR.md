# Order one-hundred-sixty-seven floor

A submit is refused when `oneHundredSixtySeven`, `orderOneHundredSixtySeven`, or `clientOneHundredSixtySeven` is present (`Order one-hundred-sixty-seven is not supported` / `Order one-hundred-sixty-seven alias is not supported` / `Client one-hundred-sixty-seven alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-sixty-seven, so a one-hundred-sixty-seven intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSixtySevenReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-sixty-seven.test.ts` (no exchange, no secrets).
