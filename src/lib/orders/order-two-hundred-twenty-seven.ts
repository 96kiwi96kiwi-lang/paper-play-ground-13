/** Refuse order-two-hundred-twenty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentySeven, orderTwoHundredTwentySeven, or
 * clientTwoHundredTwentySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-seven, so a two-hundred-twenty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentySevenReason(
  twoHundredTwentySeven?: unknown,
  orderTwoHundredTwentySeven?: unknown,
  clientTwoHundredTwentySeven?: unknown,
): string | null {
  if (present(twoHundredTwentySeven)) {
    return "Order two-hundred-twenty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentySeven)) {
    return "Order two-hundred-twenty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentySeven)) {
    return "Client two-hundred-twenty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
