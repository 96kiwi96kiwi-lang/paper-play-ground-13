/** Refuse order-two-hundred-twenty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentyThree, orderTwoHundredTwentyThree, or
 * clientTwoHundredTwentyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-three, so a two-hundred-twenty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyThreeReason(
  twoHundredTwentyThree?: unknown,
  orderTwoHundredTwentyThree?: unknown,
  clientTwoHundredTwentyThree?: unknown,
): string | null {
  if (present(twoHundredTwentyThree)) {
    return "Order two-hundred-twenty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentyThree)) {
    return "Order two-hundred-twenty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentyThree)) {
    return "Client two-hundred-twenty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
