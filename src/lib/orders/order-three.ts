/** Refuse order-three flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present three, orderThree, or
 * clientThree is refused: placeLimitOrder / placeMarketOrder do not set an
 * order three, so a three intent would be ignored and the order would rest or
 * fill as a plain spot order. Three is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThreeReason(
  three?: unknown,
  orderThree?: unknown,
  clientThree?: unknown,
): string | null {
  if (present(three)) {
    return "Order three is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThree)) {
    return "Order three alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThree)) {
    return "Client three alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
