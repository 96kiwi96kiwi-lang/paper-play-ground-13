# Order one-hundred-nine floor

`orderOneHundredNineReason` refuses a present `oneHundredNine`, `orderOneHundredNine`, or `clientOneHundredNine`. Paper and KuCoin adapters place one plain spot order and do not attach a one-hundred-nine tag, so a present one-hundred-nine would otherwise be dropped and the order would rest or fill as a plain spot order. Omitted, null, false, and blank still pass. Zero is present and is refused. This is a metadata floor, not a halt, and does not flatten positions.

`OrderManager.submit` calls `orderOneHundredNineReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. Vitest: `tests/order-one-hundred-nine.test.ts` (no exchange, no secrets). Default mode is paper.
