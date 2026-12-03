/** Refuse order-fear flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fear, orderFear, or
 * clientFear is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fear, so a fear intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFearReason(
  fear?: unknown,
  orderFear?: unknown,
  clientFear?: unknown,
): string | null {
  if (present(fear)) {
    return "Order fear is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFear)) {
    return "Order fear alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFear)) {
    return "Client fear alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
