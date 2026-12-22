# Order one-hundred-ninety-one floor

Spot adapters place a plain spot order. They do not honor a `oneHundredNinetyOne`, `orderOneHundredNinetyOne`, or `clientOneHundredNinetyOne` field.

A present value is refused by `orderOneHundredNinetyOneReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-ninety-one.ts` and the call in `OrderManager.submit`.
