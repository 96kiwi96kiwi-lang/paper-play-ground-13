# Order one-hundred-ninety-six floor

Spot adapters place a plain spot order. They do not honor a `oneHundredNinetySix`, `orderOneHundredNinetySix`, or `clientOneHundredNinetySix` field.

A present value is refused by `orderOneHundredNinetySixReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-ninety-six.ts` and the call in `OrderManager.submit`.
