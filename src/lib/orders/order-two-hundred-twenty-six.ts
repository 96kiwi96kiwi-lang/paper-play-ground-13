/** Refuse order-two-hundred-twenty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwentySix, orderTwoHundredTwentySix, or
 * clientTwoHundredTwentySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty-six, so a two-hundred-twenty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwentySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentySixReason(
  twoHundredTwentySix?: unknown,
  orderTwoHundredTwentySix?: unknown,
  clientTwoHundredTwentySix?: unknown,
): string | null {
  if (present(twoHundredTwentySix)) {
    return "Order two-hundred-twenty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwentySix)) {
    return "Order two-hundred-twenty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwentySix)) {
    return "Client two-hundred-twenty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
