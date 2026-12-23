/** Refuse order-one-hundred-ninety-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetyThree, orderOneHundredNinetyThree, or
 * clientOneHundredNinetyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-three, so a one-hundred-ninety-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetyThreeReason(
  oneHundredNinetyThree?: unknown,
  orderOneHundredNinetyThree?: unknown,
  clientOneHundredNinetyThree?: unknown,
): string | null {
  if (present(oneHundredNinetyThree)) {
    return "Order one-hundred-ninety-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetyThree)) {
    return "Order one-hundred-ninety-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetyThree)) {
    return "Client one-hundred-ninety-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
