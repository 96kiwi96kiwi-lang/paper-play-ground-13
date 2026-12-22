# Order one-hundred-eighty-seven floor

Spot adapters place a plain spot order. They do not honor a `oneHundredEightySeven`, `orderOneHundredEightySeven`, or `clientOneHundredEightySeven` field.

A present value is refused by `orderOneHundredEightySevenReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-eighty-seven.ts` and the call in `OrderManager.submit`.
