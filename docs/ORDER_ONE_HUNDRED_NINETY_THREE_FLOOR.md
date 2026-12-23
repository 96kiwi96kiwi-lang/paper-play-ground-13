# Order one-hundred-ninety-three floor

Spot adapters place a plain spot order. They do not honor a `oneHundredNinetyThree`, `orderOneHundredNinetyThree`, or `clientOneHundredNinetyThree` field.

A present value is refused by `orderOneHundredNinetyThreeReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-one-hundred-ninety-three.ts` and the call in `OrderManager.submit`.
