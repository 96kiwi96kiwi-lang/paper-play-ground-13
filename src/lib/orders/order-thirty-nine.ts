/** Refuse order-thirty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtyNine, orderThirtyNine, or
 * clientThirtyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-nine, so a thirty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-nine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyNineReason(
  thirtyNine?: unknown,
  orderThirtyNine?: unknown,
  clientThirtyNine?: unknown,
): string | null {
  if (present(thirtyNine)) {
    return "Order thirty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtyNine)) {
    return "Order thirty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtyNine)) {
    return "Client thirty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
