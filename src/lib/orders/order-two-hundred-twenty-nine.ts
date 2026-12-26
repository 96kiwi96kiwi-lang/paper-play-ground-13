/** Refuse order-two-hundred-twenty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentyNine, orderTwoHundredTwentyNine, or
 * clientTwoHundredTwentyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-nine, so a two-hundred-twenty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyNineReason(
  twoHundredTwentyNine?: unknown,
  orderTwoHundredTwentyNine?: unknown,
  clientTwoHundredTwentyNine?: unknown,
): string | null {
  if (present(twoHundredTwentyNine)) {
    return "Order two-hundred-twenty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentyNine)) {
    return "Order two-hundred-twenty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentyNine)) {
    return "Client two-hundred-twenty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
