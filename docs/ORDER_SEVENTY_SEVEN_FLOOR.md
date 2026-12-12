# Order seventy-seven floor

Spot adapters place a plain spot order. They do not honor a `seventySeven`, `orderSeventySeven`, or `clientSeventySeven` field.

A present value is refused by `orderSeventySevenReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-seventy-seven.ts` and the call in `OrderManager.submit`.
