/** Refuse order-seventy-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventyThree, orderSeventyThree, or
 * clientSeventyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventy-three, so a seventy-three intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventy-three is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventyThreeReason(
  seventyThree?: unknown,
  orderSeventyThree?: unknown,
  clientSeventyThree?: unknown,
): string | null {
  if (present(seventyThree)) {
    return "Order seventy-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventyThree)) {
    return "Order seventy-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventyThree)) {
    return "Client seventy-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
