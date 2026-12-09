# Order-thirty-three metadata floor

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-thirty-three flag. A present `thirtyThree`, `orderThirtyThree`, or `clientThirtyThree` on a submit is therefore refused before the adapter is called.

Omitted, null, false, and blank values still pass. This is a metadata floor, not a hard-stop, and does not flatten positions or burn reject windows.

Helper: `src/lib/orders/order-thirty-three.ts`  
Wired in: `src/lib/orders/order-manager.ts`  
Tests: `tests/order-thirty-three.test.ts`
