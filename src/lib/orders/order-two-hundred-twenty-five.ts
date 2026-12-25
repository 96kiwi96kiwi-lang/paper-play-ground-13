/** Refuse order-two-hundred-twenty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentyFive, orderTwoHundredTwentyFive, or
 * clientTwoHundredTwentyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-five, so a two-hundred-twenty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyFiveReason(
  twoHundredTwentyFive?: unknown,
  orderTwoHundredTwentyFive?: unknown,
  clientTwoHundredTwentyFive?: unknown,
): string | null {
  if (present(twoHundredTwentyFive)) {
    return "Order two-hundred-twenty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentyFive)) {
    return "Order two-hundred-twenty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentyFive)) {
    return "Client two-hundred-twenty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
