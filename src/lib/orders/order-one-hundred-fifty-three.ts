/** Refuse order-one-hundred-fifty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftyThree, orderOneHundredFiftyThree, or
 * clientOneHundredFiftyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-three, so a one-hundred-fifty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftyThreeReason(
  oneHundredFiftyThree?: unknown,
  orderOneHundredFiftyThree?: unknown,
  clientOneHundredFiftyThree?: unknown,
): string | null {
  if (present(oneHundredFiftyThree)) {
    return "Order one-hundred-fifty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftyThree)) {
    return "Order one-hundred-fifty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftyThree)) {
    return "Client one-hundred-fifty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
