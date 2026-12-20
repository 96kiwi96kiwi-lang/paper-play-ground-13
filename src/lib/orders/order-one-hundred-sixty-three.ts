/** Refuse order-one-hundred-sixty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixtyThree, orderOneHundredSixtyThree, or
 * clientOneHundredSixtyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixty-three, so a one-hundred-sixty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixtyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixtyThreeReason(
  oneHundredSixtyThree?: unknown,
  orderOneHundredSixtyThree?: unknown,
  clientOneHundredSixtyThree?: unknown,
): string | null {
  if (present(oneHundredSixtyThree)) {
    return "Order one-hundred-sixty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixtyThree)) {
    return "Order one-hundred-sixty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixtyThree)) {
    return "Client one-hundred-sixty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
