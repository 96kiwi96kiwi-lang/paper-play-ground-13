# Order one-hundred-forty-five floor

Spot adapters place a plain spot order. They do not honor a `oneHundredFortyFive`, `orderOneHundredFortyFive`, or `clientOneHundredFortyFive` field.

A present value is refused by `orderOneHundredFortyFiveReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-forty-five.ts` and the call in `OrderManager.submit`.
