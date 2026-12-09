# Order-thirty-two metadata floor

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-thirty-two flag. A present `thirtyTwo`, `orderThirtyTwo`, or `clientThirtyTwo` on a submit is therefore refused before the adapter is called.

Omitted, null, false, and blank values still pass. This is a metadata floor, not a hard-stop, and does not flatten positions or burn reject windows.

Helper: `src/lib/orders/order-thirty-two.ts`  
Wired in: `src/lib/orders/order-manager.ts`  
Tests: `tests/order-thirty-two.test.ts`
