/** Refuse order-one-hundred-seventy-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventyThree, orderOneHundredSeventyThree, or
 * clientOneHundredSeventyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-three, so a one-hundred-seventy-three intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyThreeReason(
  oneHundredSeventyThree?: unknown,
  orderOneHundredSeventyThree?: unknown,
  clientOneHundredSeventyThree?: unknown,
): string | null {
  if (present(oneHundredSeventyThree)) {
    return "Order one-hundred-seventy-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventyThree)) {
    return "Order one-hundred-seventy-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventyThree)) {
    return "Client one-hundred-seventy-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
