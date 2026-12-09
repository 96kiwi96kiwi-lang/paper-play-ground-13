/** Refuse order-thirty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtyOne, orderThirtyOne, or
 * clientThirtyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-one, so a thirty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-one is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyOneReason(
  thirtyOne?: unknown,
  orderThirtyOne?: unknown,
  clientThirtyOne?: unknown,
): string | null {
  if (present(thirtyOne)) {
    return "Order thirty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtyOne)) {
    return "Order thirty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtyOne)) {
    return "Client thirty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
