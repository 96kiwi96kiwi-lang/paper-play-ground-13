# Order one-hundred-ninety-five floor

Spot adapters place a plain spot order. They do not honor a `oneHundredNinetyFive`, `orderOneHundredNinetyFive`, or `clientOneHundredNinetyFive` field.

A present value is refused by `orderOneHundredNinetyFiveReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-ninety-five.ts` and the call in `OrderManager.submit`.
