# Order one-hundred-eight floor

`orderOneHundredEightReason` refuses a present `oneHundredEight`, `orderOneHundredEight`, or `clientOneHundredEight`. Paper and KuCoin adapters place one plain spot order and do not attach a one-hundred-eight tag, so a present one-hundred-eight would otherwise be dropped and the order would rest or fill as a plain spot order. Omitted, null, false, and blank still pass. Zero is present and is refused. This is a metadata floor, not a halt, and does not flatten positions.

`OrderManager.submit` calls `orderOneHundredEightReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. Vitest: `tests/order-one-hundred-eight.test.ts` (no exchange, no secrets). Default mode is paper.
