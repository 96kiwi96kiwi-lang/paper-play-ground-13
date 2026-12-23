/** Refuse order-two-hundred-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredFour, orderTwoHundredFour, or
 * clientTwoHundredFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-four, so a two-hundred-four intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredFourReason(
  twoHundredFour?: unknown,
  orderTwoHundredFour?: unknown,
  clientTwoHundredFour?: unknown,
): string | null {
  if (present(twoHundredFour)) {
    return "Order two-hundred-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredFour)) {
    return "Order two-hundred-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredFour)) {
    return "Client two-hundred-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
