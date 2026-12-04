# Order horror floor

A submit is refused when `horror`, `orderHorror`, or `clientHorror` is present (`Order horror is not supported` / `Order horror alias is not supported` / `Client horror alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order horror, so a horror intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderHorrorReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-horror.test.ts` (no exchange, no secrets).
