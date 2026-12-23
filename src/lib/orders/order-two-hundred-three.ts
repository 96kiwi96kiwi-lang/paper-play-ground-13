/** Refuse order-two-hundred-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThree, orderTwoHundredThree, or
 * clientTwoHundredThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-three, so a two-hundred-three intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThreeReason(
  twoHundredThree?: unknown,
  orderTwoHundredThree?: unknown,
  clientTwoHundredThree?: unknown,
): string | null {
  if (present(twoHundredThree)) {
    return "Order two-hundred-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThree)) {
    return "Order two-hundred-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThree)) {
    return "Client two-hundred-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
