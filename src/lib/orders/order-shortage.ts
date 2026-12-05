/** Refuse order-shortage flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present shortage, orderShortage, or
 * clientShortage is refused: placeLimitOrder / placeMarketOrder do not set an
 * order shortage, so a shortage intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderShortageReason(
  shortage?: unknown,
  orderShortage?: unknown,
  clientShortage?: unknown,
): string | null {
  if (present(shortage)) {
    return "Order shortage is not supported; the adapter would place a plain spot order";
  }
  if (present(orderShortage)) {
    return "Order shortage alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientShortage)) {
    return "Client shortage alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
