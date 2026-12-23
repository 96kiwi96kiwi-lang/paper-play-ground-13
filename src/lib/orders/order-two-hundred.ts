/** Refuse order-two-hundred flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundred, orderTwoHundred, or
 * clientTwoHundred is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred, so a two-hundred intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundred is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredReason(
  twoHundred?: unknown,
  orderTwoHundred?: unknown,
  clientTwoHundred?: unknown,
): string | null {
  if (present(twoHundred)) {
    return "Order two-hundred is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundred)) {
    return "Order two-hundred alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundred)) {
    return "Client two-hundred alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
