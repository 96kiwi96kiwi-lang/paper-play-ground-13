# Order tendency floor

A submit is refused when `tendency`, `orderTendency`, or `clientTendency` is present (`Order tendency is not supported` / `Order tendency alias is not supported` / `Client tendency alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order tendency, so a tendency intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderTendencyReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-tendency.test.ts` (no exchange, no secrets).
