# Order injury floor

A submit is refused when `injury`, `orderInjury`, or `clientInjury` is present (`Order injury is not supported` / `Order injury alias is not supported` / `Client injury alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order injury, so an injury intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderInjuryReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-injury.test.ts` (no exchange, no secrets).
