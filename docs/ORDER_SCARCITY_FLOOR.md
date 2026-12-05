# Order scarcity floor

A submit is refused when `scarcity`, `orderScarcity`, or `clientScarcity` is present (`Order scarcity is not supported` / `Order scarcity alias is not supported` / `Client scarcity alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order scarcity, so a scarcity intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderScarcityReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-scarcity.test.ts` (no exchange, no secrets).
