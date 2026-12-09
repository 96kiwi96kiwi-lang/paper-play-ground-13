# Order-thirty-eight metadata floor

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-thirty-eight flag. A present `thirtyEight`, `orderThirtyEight`, or `clientThirtyEight` on a submit is therefore refused before the adapter is called.

Omitted, null, false, and blank values still pass. This is a metadata floor, not a hard-stop, and does not flatten positions or burn reject windows.

Helper: `src/lib/orders/order-thirty-eight.ts`  
Wired in: `src/lib/orders/order-manager.ts`  
Tests: `tests/order-thirty-eight.test.ts`
