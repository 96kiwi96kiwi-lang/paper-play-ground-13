/** Refuse order-forty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fortyThree, orderFortyThree, or
 * clientFortyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order forty-three, so a forty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. Forty-three is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFortyThreeReason(
  fortyThree?: unknown,
  orderFortyThree?: unknown,
  clientFortyThree?: unknown,
): string | null {
  if (present(fortyThree)) {
    return "Order forty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFortyThree)) {
    return "Order forty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFortyThree)) {
    return "Client forty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
