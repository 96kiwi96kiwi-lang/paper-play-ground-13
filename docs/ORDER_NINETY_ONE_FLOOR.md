# Order ninety-one floor

`orderNinetyOneReason` refuses a present `ninetyOne`, `orderNinetyOne`, or `clientNinetyOne`. Paper and KuCoin adapters place one plain spot order and do not attach a ninety-one tag, so a present ninety-one would otherwise be dropped and the order would rest or fill as a plain spot order. Omitted, null, false, and blank still pass. Zero is present and is refused. This is a metadata floor, not a halt, and does not flatten positions.

`OrderManager.submit` calls `orderNinetyOneReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. Vitest: `tests/order-ninety-one.test.ts` (no exchange, no secrets). Default mode is paper.
