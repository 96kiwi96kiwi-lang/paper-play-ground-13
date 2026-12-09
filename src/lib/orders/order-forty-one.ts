/** Refuse order-forty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortyOne, orderFortyOne, or
 * clientFortyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-one, so a forty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-one is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyOneReason(
  fortyOne?: unknown,
  orderFortyOne?: unknown,
  clientFortyOne?: unknown,
): string | null {
  if (present(fortyOne)) {
    return "Order forty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortyOne)) {
    return "Order forty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortyOne)) {
    return "Client forty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
