/** Refuse order-two-hundred-twenty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwenty, orderTwoHundredTwenty, or
 * clientTwoHundredTwenty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twenty, so a two-hundred-twenty intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwenty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwentyReason(
  twoHundredTwenty?: unknown,
  orderTwoHundredTwenty?: unknown,
  clientTwoHundredTwenty?: unknown,
): string | null {
  if (present(twoHundredTwenty)) {
    return "Order two-hundred-twenty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwenty)) {
    return "Order two-hundred-twenty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwenty)) {
    return "Client two-hundred-twenty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
