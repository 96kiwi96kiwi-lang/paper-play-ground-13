# Order volume floor

A submit is refused when `volume`, `orderVolume`, or `clientVolume` is present (`Order volume is not supported` / `Order volume alias is not supported` / `Client volume alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order volume, so a volume intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderVolumeReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-volume.test.ts` (no exchange, no secrets).
