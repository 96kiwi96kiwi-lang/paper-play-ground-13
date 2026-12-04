# Order damage floor

A submit is refused when `damage`, `orderDamage`, or `clientDamage` is present (`Order damage is not supported` / `Order damage alias is not supported` / `Client damage alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order damage, so a damage intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderDamageReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-damage.test.ts` (no exchange, no secrets).
