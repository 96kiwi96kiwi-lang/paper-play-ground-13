/** Refuse order-thirty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtyFour, orderThirtyFour, or
 * clientThirtyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-four, so a thirty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-four is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyFourReason(
  thirtyFour?: unknown,
  orderThirtyFour?: unknown,
  clientThirtyFour?: unknown,
): string | null {
  if (present(thirtyFour)) {
    return "Order thirty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtyFour)) {
    return "Order thirty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtyFour)) {
    return "Client thirty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
