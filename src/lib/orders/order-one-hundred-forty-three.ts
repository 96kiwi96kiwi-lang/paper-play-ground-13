/** Refuse order-one-hundred-forty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFortyThree, orderOneHundredFortyThree, or
 * clientOneHundredFortyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty-three, so a one-hundred-forty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFortyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortyThreeReason(
  oneHundredFortyThree?: unknown,
  orderOneHundredFortyThree?: unknown,
  clientOneHundredFortyThree?: unknown,
): string | null {
  if (present(oneHundredFortyThree)) {
    return "Order one-hundred-forty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFortyThree)) {
    return "Order one-hundred-forty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFortyThree)) {
    return "Client one-hundred-forty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
