# Order allure floor

A submit is refused when `allure`, `orderAllure`, or `clientAllure` is present (`Order allure is not supported` / `Order allure alias is not supported` / `Client allure alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order allure, so an allure intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAllureReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-allure.test.ts` (no exchange, no secrets).
