/** Refuse order-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present one, orderOne, or
 * clientOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one, so a one intent would be ignored and the order would rest or
 * fill as a plain spot order. One is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneReason(
  one?: unknown,
  orderOne?: unknown,
  clientOne?: unknown,
): string | null {
  if (present(one)) {
    return "Order one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOne)) {
    return "Order one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOne)) {
    return "Client one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
