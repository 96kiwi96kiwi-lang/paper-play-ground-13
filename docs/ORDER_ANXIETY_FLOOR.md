# Order anxiety floor

A submit is refused when `anxiety`, `orderAnxiety`, or `clientAnxiety` is present (`Order anxiety is not supported` / `Order anxiety alias is not supported` / `Client anxiety alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order anxiety, so an anxiety intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAnxietyReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-anxiety.test.ts` (no exchange, no secrets).
