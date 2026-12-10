/** Refuse order-forty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortyEight, orderFortyEight, or
 * clientFortyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-eight, so a forty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-eight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyEightReason(
  fortyEight?: unknown,
  orderFortyEight?: unknown,
  clientFortyEight?: unknown,
): string | null {
  if (present(fortyEight)) {
    return "Order forty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortyEight)) {
    return "Order forty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortyEight)) {
    return "Client forty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
