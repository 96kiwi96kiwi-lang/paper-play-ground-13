/** Refuse order-two-hundred-thirty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThirtyOne, orderTwoHundredThirtyOne, or
 * clientTwoHundredThirtyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-thirty-one, so a two-hundred-thirty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThirtyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThirtyOneReason(
  twoHundredThirtyOne?: unknown,
  orderTwoHundredThirtyOne?: unknown,
  clientTwoHundredThirtyOne?: unknown,
): string | null {
  if (present(twoHundredThirtyOne)) {
    return "Order two-hundred-thirty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThirtyOne)) {
    return "Order two-hundred-thirty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThirtyOne)) {
    return "Client two-hundred-thirty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
