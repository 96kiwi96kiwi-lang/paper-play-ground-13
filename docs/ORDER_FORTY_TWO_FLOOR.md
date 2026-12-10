# Order-forty-two metadata floor

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-forty-two flag. A present `fortyTwo`, `orderFortyTwo`, or `clientFortyTwo` on a submit is therefore refused before the adapter is called.

Omitted, null, false, and blank values still pass. This is a metadata floor, not a hard-stop, and does not flatten positions or burn reject windows.

Helper: `src/lib/orders/order-forty-two.ts`  
Wired in: `src/lib/orders/order-manager.ts`  
Tests: `tests/order-forty-two.test.ts`
