/** Refuse order-two-hundred-eleven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredEleven, orderTwoHundredEleven, or
 * clientTwoHundredEleven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-eleven, so a two-hundred-eleven intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredEleven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredElevenReason(
  twoHundredEleven?: unknown,
  orderTwoHundredEleven?: unknown,
  clientTwoHundredEleven?: unknown,
): string | null {
  if (present(twoHundredEleven)) {
    return "Order two-hundred-eleven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredEleven)) {
    return "Order two-hundred-eleven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredEleven)) {
    return "Client two-hundred-eleven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
