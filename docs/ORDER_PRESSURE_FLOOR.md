# Order pressure floor

A submit is refused when `pressure`, `orderPressure`, or `clientPressure` is present (`Order pressure is not supported` / `Order pressure alias is not supported` / `Client pressure alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order pressure, so a pressure intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPressureReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-pressure.test.ts` (no exchange, no secrets).
