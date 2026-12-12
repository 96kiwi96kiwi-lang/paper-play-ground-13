# Order seventy-five floor

Spot adapters place a plain spot order. They do not honor a `seventyFive`, `orderSeventyFive`, or `clientSeventyFive` field.

A present value is refused by `orderSeventyFiveReason` before any adapter call. Omitted, null, false, and blank values pass. This is a metadata floor, not a hard-stop. It does not flatten positions or require an operator token.

See `src/lib/orders/order-seventy-five.ts` and the call in `OrderManager.submit`.
