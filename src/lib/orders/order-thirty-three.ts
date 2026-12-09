/** Refuse order-thirty-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtyThree, orderThirtyThree, or
 * clientThirtyThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-three, so a thirty-three intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-three is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyThreeReason(
  thirtyThree?: unknown,
  orderThirtyThree?: unknown,
  clientThirtyThree?: unknown,
): string | null {
  if (present(thirtyThree)) {
    return "Order thirty-three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtyThree)) {
    return "Order thirty-three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtyThree)) {
    return "Client thirty-three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
