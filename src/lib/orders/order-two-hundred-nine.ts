/** Refuse order-two-hundred-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredNine, orderTwoHundredNine, or
 * clientTwoHundredNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-nine, so a two-hundred-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredNineReason(
  twoHundredNine?: unknown,
  orderTwoHundredNine?: unknown,
  clientTwoHundredNine?: unknown,
): string | null {
  if (present(twoHundredNine)) {
    return "Order two-hundred-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredNine)) {
    return "Order two-hundred-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredNine)) {
    return "Client two-hundred-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
