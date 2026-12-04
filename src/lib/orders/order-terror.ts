/** Refuse order-terror flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present terror, orderTerror, or
 * clientTerror is refused: placeLimitOrder / placeMarketOrder do not set an
 * order terror, so a terror intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTerrorReason(
  terror?: unknown,
  orderTerror?: unknown,
  clientTerror?: unknown,
): string | null {
  if (present(terror)) {
    return "Order terror is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTerror)) {
    return "Order terror alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTerror)) {
    return "Client terror alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
