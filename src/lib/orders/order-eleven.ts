/** Refuse order-eleven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eleven, orderEleven, or
 * clientEleven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eleven, so an eleven intent would be ignored and the order would rest or
 * fill as a plain spot order. Eleven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderElevenReason(
  eleven?: unknown,
  orderEleven?: unknown,
  clientEleven?: unknown,
): string | null {
  if (present(eleven)) {
    return "Order eleven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEleven)) {
    return "Order eleven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEleven)) {
    return "Client eleven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
