# Order two-hundred-six floor

Spot adapters place a plain spot order. They do not honor a `twoHundredSix`, `orderTwoHundredSix`, or `clientTwoHundredSix` field.

A present value is refused by `orderTwoHundredSixReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-two-hundred-six.ts` and the call in `OrderManager.submit`.
