/** Refuse order-method flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present method, orderMethod, or
 * clientMethod is refused: placeLimitOrder / placeMarketOrder do not set an
 * order method, so a method intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderMethodReason(
  method?: unknown,
  orderMethod?: unknown,
  clientMethod?: unknown,
): string | null {
  if (present(method)) {
    return "Order method is not supported; the adapter would place a plain spot order";
  }
  if (present(orderMethod)) {
    return "Order method alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientMethod)) {
    return "Client method alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
