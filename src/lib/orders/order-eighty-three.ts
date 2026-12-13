/** Refuse order-eighty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightyThree, orderEightyThree, or
 * clientEightyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightyThree, so an eightyThree intent would be ignored and the order would rest or
 * fill as a plain spot order. EightyThree is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightyThreeReason(
  eightyThree?: unknown,
  orderEightyThree?: unknown,
  clientEightyThree?: unknown,
): string | null {
  if (present(eightyThree)) {
    return "Order eighty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightyThree)) {
    return "Order eighty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightyThree)) {
    return "Client eighty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
