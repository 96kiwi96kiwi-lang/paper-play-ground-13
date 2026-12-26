/** Refuse order-two-hundred-thirty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThirtyFour, orderTwoHundredThirtyFour, or
 * clientTwoHundredThirtyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-thirty-four, so a two-hundred-thirty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThirtyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThirtyFourReason(
  twoHundredThirtyFour?: unknown,
  orderTwoHundredThirtyFour?: unknown,
  clientTwoHundredThirtyFour?: unknown,
): string | null {
  if (present(twoHundredThirtyFour)) {
    return "Order two-hundred-thirty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThirtyFour)) {
    return "Order two-hundred-thirty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThirtyFour)) {
    return "Client two-hundred-thirty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
