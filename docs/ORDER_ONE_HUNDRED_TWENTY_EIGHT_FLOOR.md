# Order one-hundred-twenty-eight floor

Metadata floor that refuses a present `oneHundredTwentyEight`, `orderOneHundredTwentyEight`, or `clientOneHundredTwentyEight` before any adapter.

The spot adapters (`placeLimitOrder` / `placeMarketOrder`) do not set an order-one-hundred-twenty-eight flag. A present value would be ignored and the order would rest or fill as a plain spot order. The floor refuses the intent instead.

- Not a halt.
- Does not flatten positions.
- Omitted, null, false, and blank values pass.
- Wired at the top of `OrderManager.submit` together with earlier numbered floors.
