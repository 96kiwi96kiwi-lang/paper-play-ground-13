/** Refuse order-nil flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present nil, orderNil, or
 * clientNil is refused: placeLimitOrder / placeMarketOrder do not set an
 * order nil, so a nil intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNilReason(
  nil?: unknown,
  orderNil?: unknown,
  clientNil?: unknown,
): string | null {
  if (present(nil)) {
    return "Order nil is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNil)) {
    return "Order nil alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNil)) {
    return "Client nil alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
