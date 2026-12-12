# Order sixty-nine floor

Spot adapters place a plain spot order. They do not honor a `sixtyNine`, `orderSixtyNine`, or `clientSixtyNine` field.

A present value is refused by `orderSixtyNineReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-sixty-nine.ts` and the call in `OrderManager.submit`.
