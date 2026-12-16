/** Refuse order-one-hundred-twenty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentyThree, orderOneHundredTwentyThree, or
 * clientOneHundredTwentyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-three, so a one-hundred-twenty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentyThreeReason(
  oneHundredTwentyThree?: unknown,
  orderOneHundredTwentyThree?: unknown,
  clientOneHundredTwentyThree?: unknown,
): string | null {
  if (present(oneHundredTwentyThree)) {
    return "Order one-hundred-twenty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentyThree)) {
    return "Order one-hundred-twenty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentyThree)) {
    return "Client one-hundred-twenty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
