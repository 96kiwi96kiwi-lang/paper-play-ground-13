/** Refuse order-forty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present forty, orderForty, or
 * clientForty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty, so a forty intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyReason(
  forty?: unknown,
  orderForty?: unknown,
  clientForty?: unknown,
): string | null {
  if (present(forty)) {
    return "Order forty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderForty)) {
    return "Order forty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientForty)) {
    return "Client forty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
