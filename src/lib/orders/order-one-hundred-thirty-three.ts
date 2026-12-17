/** Refuse order-one-hundred-thirty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtyThree, orderOneHundredThirtyThree, or
 * clientOneHundredThirtyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-three, so a one-hundred-thirty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtyThreeReason(
  oneHundredThirtyThree?: unknown,
  orderOneHundredThirtyThree?: unknown,
  clientOneHundredThirtyThree?: unknown,
): string | null {
  if (present(oneHundredThirtyThree)) {
    return "Order one-hundred-thirty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtyThree)) {
    return "Order one-hundred-thirty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtyThree)) {
    return "Client one-hundred-thirty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
