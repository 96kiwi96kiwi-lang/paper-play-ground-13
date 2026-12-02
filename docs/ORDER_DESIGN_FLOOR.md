# Order design floor

A submit is refused when `design`, `orderDesign`, or `clientDesign` is present (`Order design is not supported` / `Order design alias is not supported` / `Client design alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order design, so a design intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderDesignReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-design.test.ts` (no exchange, no secrets).
