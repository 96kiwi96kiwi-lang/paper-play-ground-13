/** Refuse order-forty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortyNine, orderFortyNine, or
 * clientFortyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-nine, so a forty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-nine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyNineReason(
  fortyNine?: unknown,
  orderFortyNine?: unknown,
  clientFortyNine?: unknown,
): string | null {
  if (present(fortyNine)) {
    return "Order forty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortyNine)) {
    return "Order forty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortyNine)) {
    return "Client forty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
