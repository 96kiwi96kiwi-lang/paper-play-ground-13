# Order fifty-four floor

Spot adapters place a plain spot order. They do not honor a `fiftyFour`, `orderFiftyFour`, or `clientFiftyFour` field.

A present value is refused by `orderFiftyFourReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-fifty-four.ts` and the call in `OrderManager.submit`.
