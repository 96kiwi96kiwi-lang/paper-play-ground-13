# Order-forty-three metadata floor

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-forty-three flag. A present `fortyThree`, `orderFortyThree`, or `clientFortyThree` on a submit is therefore refused before the adapter is called.

Omitted, null, false, and blank values still pass. This is a metadata floor, not a hard-stop, and does not flatten positions or burn reject windows.

Helper: `src/lib/orders/order-forty-three.ts`  
Wired in: `src/lib/orders/order-manager.ts`  
Tests: `tests/order-forty-three.test.ts`
