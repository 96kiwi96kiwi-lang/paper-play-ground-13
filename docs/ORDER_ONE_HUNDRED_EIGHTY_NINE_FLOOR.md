# Order one-hundred-eighty-nine floor

Spot adapters place a plain spot order. They do not honor a `oneHundredEightyNine`, `orderOneHundredEightyNine`, or `clientOneHundredEightyNine` field.

A present value is refused by `orderOneHundredEightyNineReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-eighty-nine.ts` and the call in `OrderManager.submit`.
