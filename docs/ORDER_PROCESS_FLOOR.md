# Order process floor

A submit is refused when `process`, `orderProcess`, or `clientProcess` is present (`Order process is not supported` / `Order process alias is not supported` / `Client process alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order process, so a process intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderProcessReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-process.test.ts` (no exchange, no secrets).
