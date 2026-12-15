# Order one-hundred-five floor

`orderOneHundredFiveReason` refuses a present `oneHundredFive`, `orderOneHundredFive`, or `clientOneHundredFive`. Paper and KuCoin adapters place one plain spot order and do not attach a one-hundred-five tag, so a present one-hundred-five would otherwise be dropped and the order would rest or fill as a plain spot order. Omitted, null, false, and blank still pass. Zero is present and is refused. This is a metadata floor, not a halt, and does not flatten positions.

`OrderManager.submit` calls `orderOneHundredFiveReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. Vitest: `tests/order-one-hundred-five.test.ts` (no exchange, no secrets). Default mode is paper.
