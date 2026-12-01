# Order favoritism floor

A submit is refused when `favoritism`, `orderFavoritism`, or `clientFavoritism` is present (`Order favoritism is not supported` / `Order favoritism alias is not supported` / `Client favoritism alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order favoritism, so a favoritism intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderFavoritismReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-favoritism.test.ts` (no exchange, no secrets).
