# Order terror floor

A submit is refused when `terror`, `orderTerror`, or `clientTerror` is present (`Order terror is not supported` / `Order terror alias is not supported` / `Client terror alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order terror, so a terror intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderTerrorReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-terror.test.ts` (no exchange, no secrets).
