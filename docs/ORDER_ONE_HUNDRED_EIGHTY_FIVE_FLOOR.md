# Order one-hundred-eighty-five floor

Spot adapters place a plain spot order. They do not honor a `oneHundredEightyFive`, `orderOneHundredEightyFive`, or `clientOneHundredEightyFive` field.

A present value is refused by `orderOneHundredEightyFiveReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-eighty-five.ts` and the call in `OrderManager.submit`.
