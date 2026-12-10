/** Refuse order-forty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortyTwo, orderFortyTwo, or
 * clientFortyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-two, so a forty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-two is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyTwoReason(
  fortyTwo?: unknown,
  orderFortyTwo?: unknown,
  clientFortyTwo?: unknown,
): string | null {
  if (present(fortyTwo)) {
    return "Order forty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortyTwo)) {
    return "Order forty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortyTwo)) {
    return "Client forty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
