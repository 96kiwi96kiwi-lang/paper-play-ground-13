# Order two-hundred-five floor

Spot adapters place a plain spot order. They do not honor a `twoHundredFive`, `orderTwoHundredFive`, or `clientTwoHundredFive` field.

A present value is refused by `orderTwoHundredFiveReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-two-hundred-five.ts` and the call in `OrderManager.submit`.
