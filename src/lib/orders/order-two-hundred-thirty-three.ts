/** Refuse order-two-hundred-thirty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThirtyThree, orderTwoHundredThirtyThree, or
 * clientTwoHundredThirtyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-thirty-three, so a two-hundred-thirty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThirtyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThirtyThreeReason(
  twoHundredThirtyThree?: unknown,
  orderTwoHundredThirtyThree?: unknown,
  clientTwoHundredThirtyThree?: unknown,
): string | null {
  if (present(twoHundredThirtyThree)) {
    return "Order two-hundred-thirty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThirtyThree)) {
    return "Order two-hundred-thirty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThirtyThree)) {
    return "Client two-hundred-thirty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
