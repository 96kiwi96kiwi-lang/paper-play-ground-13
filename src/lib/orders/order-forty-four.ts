/** Refuse order-forty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortyFour, orderFortyFour, or
 * clientFortyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-four, so a forty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-four is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyFourReason(
  fortyFour?: unknown,
  orderFortyFour?: unknown,
  clientFortyFour?: unknown,
): string | null {
  if (present(fortyFour)) {
    return "Order forty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortyFour)) {
    return "Order forty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortyFour)) {
    return "Client forty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
