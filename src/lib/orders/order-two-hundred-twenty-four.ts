/** Refuse order-two-hundred-twenty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentyFour, orderTwoHundredTwentyFour, or
 * clientTwoHundredTwentyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-four, so a two-hundred-twenty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyFourReason(
  twoHundredTwentyFour?: unknown,
  orderTwoHundredTwentyFour?: unknown,
  clientTwoHundredTwentyFour?: unknown,
): string | null {
  if (present(twoHundredTwentyFour)) {
    return "Order two-hundred-twenty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentyFour)) {
    return "Order two-hundred-twenty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentyFour)) {
    return "Client two-hundred-twenty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
