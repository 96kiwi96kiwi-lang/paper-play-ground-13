/** Refuse order-one-hundred-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThree, orderOneHundredThree, or
 * clientOneHundredThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-three, so a one-hundred-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThreeReason(
  oneHundredThree?: unknown,
  orderOneHundredThree?: unknown,
  clientOneHundredThree?: unknown,
): string | null {
  if (present(oneHundredThree)) {
    return "Order one-hundred-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThree)) {
    return "Order one-hundred-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThree)) {
    return "Client one-hundred-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
