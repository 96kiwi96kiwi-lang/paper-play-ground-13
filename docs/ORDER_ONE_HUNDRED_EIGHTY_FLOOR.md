# Order one-hundred-eighty floor

Refuse present `oneHundredEighty`, `orderOneHundredEighty`, or `clientOneHundredEighty` before any adapter.

Spot adapters do not set an order-one-hundred-eighty. A present flag would be ignored and the order would rest or fill as a plain spot order. This is a metadata floor, not a halt.

See `src/lib/orders/order-one-hundred-eighty.ts` and the call in `OrderManager.submit`.
