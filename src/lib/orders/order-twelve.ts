/** Refuse order-twelve flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twelve, orderTwelve, or
 * clientTwelve is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twelve, so a twelve intent would be ignored and the order would rest or
 * fill as a plain spot order. Twelve is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwelveReason(
  twelve?: unknown,
  orderTwelve?: unknown,
  clientTwelve?: unknown,
): string | null {
  if (present(twelve)) {
    return "Order twelve is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwelve)) {
    return "Order twelve alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwelve)) {
    return "Client twelve alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
