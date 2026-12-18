# Order one-hundred-forty-three floor

Spot adapters place a plain spot order. They do not honor a `oneHundredFortyThree`, `orderOneHundredFortyThree`, or `clientOneHundredFortyThree` field.

A present value is refused by `orderOneHundredFortyThreeReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-forty-three.ts` and the call in `OrderManager.submit`.
