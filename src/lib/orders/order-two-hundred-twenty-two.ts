/** Refuse order-two-hundred-twenty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentyTwo, orderTwoHundredTwentyTwo, or
 * clientTwoHundredTwentyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-two, so a two-hundred-twenty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyTwoReason(
  twoHundredTwentyTwo?: unknown,
  orderTwoHundredTwentyTwo?: unknown,
  clientTwoHundredTwentyTwo?: unknown,
): string | null {
  if (present(twoHundredTwentyTwo)) {
    return "Order two-hundred-twenty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentyTwo)) {
    return "Order two-hundred-twenty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentyTwo)) {
    return "Client two-hundred-twenty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
