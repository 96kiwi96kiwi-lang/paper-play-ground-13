# Order phobia floor

A submit is refused when `phobia`, `orderPhobia`, or `clientPhobia` is present (`Order phobia is not supported` / `Order phobia alias is not supported` / `Client phobia alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order phobia, so a phobia intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPhobiaReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-phobia.test.ts` (no exchange, no secrets).
