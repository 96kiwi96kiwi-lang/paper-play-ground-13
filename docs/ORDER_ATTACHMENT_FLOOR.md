# Order attachment floor

A submit is refused when `attachment`, `orderAttachment`, or `clientAttachment` is present (`Order attachment is not supported` / `Order attachment alias is not supported` / `Client attachment alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order attachment, so an attachment intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderAttachmentReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-attachment.test.ts` (no exchange, no secrets).
