/** Refuse order-two-hundred-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredSeven, orderTwoHundredSeven, or
 * clientTwoHundredSeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-seven, so a two-hundred-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredSeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredSevenReason(
  twoHundredSeven?: unknown,
  orderTwoHundredSeven?: unknown,
  clientTwoHundredSeven?: unknown,
): string | null {
  if (present(twoHundredSeven)) {
    return "Order two-hundred-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredSeven)) {
    return "Order two-hundred-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredSeven)) {
    return "Client two-hundred-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
