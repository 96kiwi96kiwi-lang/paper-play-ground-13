/** Refuse order-two-hundred-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredSix, orderTwoHundredSix, or
 * clientTwoHundredSix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-six, so a two-hundred-six intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredSix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredSixReason(
  twoHundredSix?: unknown,
  orderTwoHundredSix?: unknown,
  clientTwoHundredSix?: unknown,
): string | null {
  if (present(twoHundredSix)) {
    return "Order two-hundred-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredSix)) {
    return "Order two-hundred-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredSix)) {
    return "Client two-hundred-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
