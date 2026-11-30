# Order forecast floor

A submit is refused when `forecast`, `orderForecast`, or `clientForecast` is present (`Order forecast is not supported` / `Order forecast alias is not supported` / `Client forecast alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order forecast, so a forecast intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderForecastReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-forecast.test.ts` (no exchange, no secrets).
