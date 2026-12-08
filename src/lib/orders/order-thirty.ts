/** Refuse order-thirty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirty, orderThirty, or
 * clientThirty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty, so a thirty intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyReason(
  thirty?: unknown,
  orderThirty?: unknown,
  clientThirty?: unknown,
): string | null {
  if (present(thirty)) {
    return "Order thirty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirty)) {
    return "Order thirty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirty)) {
    return "Client thirty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
