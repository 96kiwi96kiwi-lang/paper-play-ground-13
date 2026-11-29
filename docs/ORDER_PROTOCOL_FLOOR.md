# Order protocol floor

A submit is refused when `protocol`, `orderProtocol`, or `clientProtocol` is present (`Order protocol is not supported` / `Order protocol alias is not supported` / `Client protocol alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order protocol, so a protocol intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderProtocolReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-protocol.test.ts` (no exchange, no secrets).
