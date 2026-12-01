/** Refuse order-stance flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present stance, orderStance, or
 * clientStance is refused: placeLimitOrder / placeMarketOrder do not set an
 * order stance, so a stance intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderStanceReason(
  stance?: unknown,
  orderStance?: unknown,
  clientStance?: unknown,
): string | null {
  if (present(stance)) {
    return "Order stance is not supported; the adapter would place a plain spot order";
  }
  if (present(orderStance)) {
    return "Order stance alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientStance)) {
    return "Client stance alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
