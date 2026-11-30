/** Refuse order-projection flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present projection, orderProjection, or
 * clientProjection is refused: placeLimitOrder / placeMarketOrder do not set an
 * order projection, so a projection intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderProjectionReason(
  projection?: unknown,
  orderProjection?: unknown,
  clientProjection?: unknown,
): string | null {
  if (present(projection)) {
    return "Order projection is not supported; the adapter would place a plain spot order";
  }
  if (present(orderProjection)) {
    return "Order projection alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientProjection)) {
    return "Client projection alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
