# Order-thirty-seven metadata floor

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-thirty-seven flag. A present `thirtySeven`, `orderThirtySeven`, or `clientThirtySeven` on a submit is therefore refused before the adapter is called.

Omitted, null, false, and blank values still pass. This is a metadata floor, not a hard-stop, and does not flatten positions or burn reject windows.

Helper: `src/lib/orders/order-thirty-seven.ts`  
Wired in: `src/lib/orders/order-manager.ts`  
Tests: `tests/order-thirty-seven.test.ts`
