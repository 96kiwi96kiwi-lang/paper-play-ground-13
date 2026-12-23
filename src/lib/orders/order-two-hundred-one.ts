/** Refuse order-two-hundred-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredOne, orderTwoHundredOne, or
 * clientTwoHundredOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-one, so a two-hundred-one intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredOneReason(
  twoHundredOne?: unknown,
  orderTwoHundredOne?: unknown,
  clientTwoHundredOne?: unknown,
): string | null {
  if (present(twoHundredOne)) {
    return "Order two-hundred-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredOne)) {
    return "Order two-hundred-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredOne)) {
    return "Client two-hundred-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
