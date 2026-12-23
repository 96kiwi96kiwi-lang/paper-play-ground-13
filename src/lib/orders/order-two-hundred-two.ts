/** Refuse order-two-hundred-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwo, orderTwoHundredTwo, or
 * clientTwoHundredTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-two, so a two-hundred-two intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwoReason(
  twoHundredTwo?: unknown,
  orderTwoHundredTwo?: unknown,
  clientTwoHundredTwo?: unknown,
): string | null {
  if (present(twoHundredTwo)) {
    return "Order two-hundred-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwo)) {
    return "Order two-hundred-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwo)) {
    return "Client two-hundred-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
