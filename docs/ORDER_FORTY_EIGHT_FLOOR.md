# Order forty-eight floor

Spot adapters place a plain spot order. They do not honor a `fortyEight`, `orderFortyEight`, or `clientFortyEight` field.

A present value is refused by `orderFortyEightReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-forty-eight.ts` and the call in `OrderManager.submit`.
