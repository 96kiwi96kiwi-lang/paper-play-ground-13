/** Refuse order-attitude flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present attitude, orderAttitude, or
 * clientAttitude is refused: placeLimitOrder / placeMarketOrder do not set an
 * order attitude, so an attitude intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderAttitudeReason(
  attitude?: unknown,
  orderAttitude?: unknown,
  clientAttitude?: unknown,
): string | null {
  if (present(attitude)) {
    return "Order attitude is not supported; the adapter would place a plain spot order";
  }
  if (present(orderAttitude)) {
    return "Order attitude alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientAttitude)) {
    return "Client attitude alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
