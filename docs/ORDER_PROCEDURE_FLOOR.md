# Order procedure floor

A submit is refused when `procedure`, `orderProcedure`, or `clientProcedure` is present (`Order procedure is not supported` / `Order procedure alias is not supported` / `Client procedure alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order procedure, so a procedure intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderProcedureReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-procedure.test.ts` (no exchange, no secrets).
