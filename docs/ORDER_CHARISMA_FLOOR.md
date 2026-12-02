# Order charisma floor

A submit is refused when `charisma`, `orderCharisma`, or `clientCharisma` is present (`Order charisma is not supported` / `Order charisma alias is not supported` / `Client charisma alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order charisma, so a charisma intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderCharismaReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-charisma.test.ts` (no exchange, no secrets).
