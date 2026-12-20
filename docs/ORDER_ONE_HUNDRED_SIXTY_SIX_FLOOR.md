# Order one-hundred-sixty-six floor

A submit is refused when `oneHundredSixtySix`, `orderOneHundredSixtySix`, or `clientOneHundredSixtySix` is present (`Order one-hundred-sixty-six is not supported` / `Order one-hundred-sixty-six alias is not supported` / `Client one-hundred-sixty-six alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order one-hundred-sixty-six, so a one-hundred-sixty-six intent would be ignored and the order would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOneHundredSixtySixReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-one-hundred-sixty-six.test.ts` (no exchange, no secrets).
