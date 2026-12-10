/** Refuse order-forty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortyFive, orderFortyFive, or
 * clientFortyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-five, so a forty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-five is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyFiveReason(
  fortyFive?: unknown,
  orderFortyFive?: unknown,
  clientFortyFive?: unknown,
): string | null {
  if (present(fortyFive)) {
    return "Order forty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortyFive)) {
    return "Order forty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortyFive)) {
    return "Client forty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
