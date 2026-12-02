/** Refuse order-organization flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present organization, orderOrganization, or
 * clientOrganization is refused: placeLimitOrder / placeMarketOrder do not set an
 * order organization, so an organization intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOrganizationReason(
  organization?: unknown,
  orderOrganization?: unknown,
  clientOrganization?: unknown,
): string | null {
  if (present(organization)) {
    return "Order organization is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOrganization)) {
    return "Order organization alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOrganization)) {
    return "Client organization alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
