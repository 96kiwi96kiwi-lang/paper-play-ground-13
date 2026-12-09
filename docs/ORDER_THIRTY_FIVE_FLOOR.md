# Order-thirty-five metadata floor

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-thirty-five flag. A present `thirtyFive`, `orderThirtyFive`, or `clientThirtyFive` on a submit is therefore refused before the adapter is called.

Omitted, null, false, and blank values still pass. This is a metadata floor, not a hard-stop, and does not flatten positions or burn reject windows.

Helper: `src/lib/orders/order-thirty-five.ts`  
Wired in: `src/lib/orders/order-manager.ts`  
Tests: `tests/order-thirty-five.test.ts`
