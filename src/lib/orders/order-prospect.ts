/** Refuse order-prospect flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present prospect, orderProspect, or
 * clientProspect is refused: placeLimitOrder / placeMarketOrder do not set an
 * order prospect, so a prospect intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderProspectReason(
  prospect?: unknown,
  orderProspect?: unknown,
  clientProspect?: unknown,
): string | null {
  if (present(prospect)) {
    return "Order prospect is not supported; the adapter would place a plain spot order";
  }
  if (present(orderProspect)) {
    return "Order prospect alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientProspect)) {
    return "Client prospect alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
