# Order one-hundred-ninety-two floor

Spot adapters place a plain spot order. They do not honor a `oneHundredNinetyTwo`, `orderOneHundredNinetyTwo`, or `clientOneHundredNinetyTwo` field.

A present value is refused by `orderOneHundredNinetyTwoReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-ninety-two.ts` and the call in `OrderManager.submit`.
