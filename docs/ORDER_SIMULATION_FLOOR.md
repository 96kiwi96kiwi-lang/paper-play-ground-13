# Order simulation floor

A submit is refused when `simulation`, `orderSimulation`, or `clientSimulation` is present (`Order simulation is not supported` / `Order simulation alias is not supported` / `Client simulation alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order simulation, so a simulation intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderSimulationReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-simulation.test.ts` (no exchange, no secrets).
