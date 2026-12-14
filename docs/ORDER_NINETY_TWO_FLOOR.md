# Order ninety-two floor

`orderNinetyTwoReason` refuses a present `ninetyTwo`, `orderNinetyTwo`, or `clientNinetyTwo`. Paper and KuCoin adapters place one plain spot order and do not attach a ninety-two tag, so a present ninety-two would otherwise be dropped and the order would rest or fill as a plain spot order. Omitted, null, false, and blank still pass. Zero is present and is refused. This is a metadata floor, not a halt, and does not flatten positions.

`OrderManager.submit` calls `orderNinetyTwoReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. Vitest: `tests/order-ninety-two.test.ts` (no exchange, no secrets). Default mode is paper.
