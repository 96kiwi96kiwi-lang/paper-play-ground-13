/** Refuse order-scarcity flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present scarcity, orderScarcity, or
 * clientScarcity is refused: placeLimitOrder / placeMarketOrder do not set an
 * order scarcity, so a scarcity intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderScarcityReason(
  scarcity?: unknown,
  orderScarcity?: unknown,
  clientScarcity?: unknown,
): string | null {
  if (present(scarcity)) {
    return "Order scarcity is not supported; the adapter would place a plain spot order";
  }
  if (present(orderScarcity)) {
    return "Order scarcity alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientScarcity)) {
    return "Client scarcity alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
