/** Refuse order-void flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present void, orderVoid, or
 * clientVoid is refused: placeLimitOrder / placeMarketOrder do not set an
 * order void, so a void intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderVoidReason(
  void_?: unknown,
  orderVoid?: unknown,
  clientVoid?: unknown,
): string | null {
  if (present(void_)) {
    return "Order void is not supported; the adapter would place a plain spot order";
  }
  if (present(orderVoid)) {
    return "Order void alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientVoid)) {
    return "Client void alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
