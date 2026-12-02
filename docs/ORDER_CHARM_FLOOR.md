# Order charm floor

A submit is refused when `charm`, `orderCharm`, or `clientCharm` is present (`Order charm is not supported` / `Order charm alias is not supported` / `Client charm alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order charm, so a charm intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderCharmReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-charm.test.ts` (no exchange, no secrets).
