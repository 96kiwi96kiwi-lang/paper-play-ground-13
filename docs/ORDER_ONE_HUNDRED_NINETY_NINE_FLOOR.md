# Order one-hundred-ninety-nine floor

Spot adapters place a plain spot order. They do not honor a `oneHundredNinetyNine`, `orderOneHundredNinetyNine`, or `clientOneHundredNinetyNine` field.

A present value is refused by `orderOneHundredNinetyNineReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-ninety-nine.ts` and the call in `OrderManager.submit`.
