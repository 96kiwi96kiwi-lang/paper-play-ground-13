# Order fifty-two floor

Spot adapters place a plain spot order. They do not honor a `fiftyTwo`, `orderFiftyTwo`, or `clientFiftyTwo` field.

A present value is refused by `orderFiftyTwoReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-fifty-two.ts` and the call in `OrderManager.submit`.
