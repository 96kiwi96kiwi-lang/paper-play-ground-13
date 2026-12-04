# Order harm floor

A submit is refused when `harm`, `orderHarm`, or `clientHarm` is present (`Order harm is not supported` / `Order harm alias is not supported` / `Client harm alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order harm, so a harm intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderHarmReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-harm.test.ts` (no exchange, no secrets).
