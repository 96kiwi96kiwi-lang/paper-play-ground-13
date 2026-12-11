# Order fifty-nine floor

Spot adapters place a plain spot order. They do not honor a `fiftyNine`, `orderFiftyNine`, or `clientFiftyNine` field.

A present value is refused by `orderFiftyNineReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-fifty-nine.ts` and the call in `OrderManager.submit`.
