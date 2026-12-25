/** Refuse order-two-hundred-twenty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentyOne, orderTwoHundredTwentyOne, or
 * clientTwoHundredTwentyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-one, so a two-hundred-twenty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyOneReason(
  twoHundredTwentyOne?: unknown,
  orderTwoHundredTwentyOne?: unknown,
  clientTwoHundredTwentyOne?: unknown,
): string | null {
  if (present(twoHundredTwentyOne)) {
    return "Order two-hundred-twenty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentyOne)) {
    return "Order two-hundred-twenty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentyOne)) {
    return "Client two-hundred-twenty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
