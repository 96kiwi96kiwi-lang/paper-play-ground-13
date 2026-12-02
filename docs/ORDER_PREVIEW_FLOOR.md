# Order preview floor

A submit is refused when `preview`, `orderPreview`, or `clientPreview` is present (`Order preview is not supported` / `Order preview alias is not supported` / `Client preview alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order preview, so a preview intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderPreviewReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-preview.test.ts` (no exchange, no secrets).
