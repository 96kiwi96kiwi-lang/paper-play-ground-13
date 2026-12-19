# Order one-hundred-fifty-two floor

Spot adapters place a plain spot order. They do not honor a `oneHundredFiftyTwo`, `orderOneHundredFiftyTwo`, or `clientOneHundredFiftyTwo` field.

A present value is refused by `orderOneHundredFiftyTwoReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-fifty-two.ts` and the call in `OrderManager.submit`.
