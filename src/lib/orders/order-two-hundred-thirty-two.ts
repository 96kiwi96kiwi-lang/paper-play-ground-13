/** Refuse order-two-hundred-thirty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThirtyTwo, orderTwoHundredThirtyTwo, or
 * clientTwoHundredThirtyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-thirty-two, so a two-hundred-thirty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThirtyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThirtyTwoReason(
  twoHundredThirtyTwo?: unknown,
  orderTwoHundredThirtyTwo?: unknown,
  clientTwoHundredThirtyTwo?: unknown,
): string | null {
  if (present(twoHundredThirtyTwo)) {
    return "Order two-hundred-thirty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThirtyTwo)) {
    return "Order two-hundred-thirty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThirtyTwo)) {
    return "Client two-hundred-thirty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
