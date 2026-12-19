# Order one-hundred-fifty-three floor

Spot adapters place a plain spot order. They do not honor a `oneHundredFiftyThree`, `orderOneHundredFiftyThree`, or `clientOneHundredFiftyThree` field.

A present value is refused by `orderOneHundredFiftyThreeReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-fifty-three.ts` and the call in `OrderManager.submit`.
