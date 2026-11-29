# Order organization floor

A submit is refused when `organization`, `orderOrganization`, or `clientOrganization` is present (`Order organization is not supported` / `Order organization alias is not supported` / `Client organization alias is not supported`).

Paper and KuCoin adapters place one plain spot order and do not set an order organization, so an organization intent would be ignored and the base size would rest or fill as a plain spot order.

Omitted, null, false, and blank still pass. Zero is present and is refused.

`OrderManager.submit` calls `orderOrganizationReason` before the adapter, so a refuse does not burn `maxRejectsInWindow`. This is a metadata floor, not a halt, and does not flatten positions.

Vitest: `tests/order-organization.test.ts` (no exchange, no secrets).
