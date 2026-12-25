/** Refuse order-two-hundred-twenty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentyEight, orderTwoHundredTwentyEight, or
 * clientTwoHundredTwentyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-eight, so a two-hundred-twenty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyEightReason(
  twoHundredTwentyEight?: unknown,
  orderTwoHundredTwentyEight?: unknown,
  clientTwoHundredTwentyEight?: unknown,
): string | null {
  if (present(twoHundredTwentyEight)) {
    return "Order two-hundred-twenty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentyEight)) {
    return "Order two-hundred-twenty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentyEight)) {
    return "Client two-hundred-twenty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
