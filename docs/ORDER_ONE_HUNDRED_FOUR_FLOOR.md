# Order one-hundred-four floor

`orderOneHundredFourReason` refuses a present `oneHundredFour`, `orderOneHundredFour`, or `clientOneHundredFour`. Paper and KuCoin adapters place one plain spot order and do not attach a one-hundred-four tag, so a present one-hundred-four would otherwise be dropped and the order would rest or fill as a plain spot order. Omitted, null, false, and blank still pass. Zero is present and is refused. This is a metadata floor, not a halt, and does not flatten positions.

`OrderManager.submit` calls `orderOneHundredFourReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. Vitest: `tests/order-one-hundred-four.test.ts` (no exchange, no secrets). Default mode is paper.
