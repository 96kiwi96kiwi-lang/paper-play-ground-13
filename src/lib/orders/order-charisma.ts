/** Refuse order-charisma flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present charisma, orderCharisma, or
 * clientCharisma is refused: placeLimitOrder / placeMarketOrder do not set an
 * order charisma, so a charisma intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderCharismaReason(
  charisma?: unknown,
  orderCharisma?: unknown,
  clientCharisma?: unknown,
): string | null {
  if (present(charisma)) {
    return "Order charisma is not supported; the adapter would place a plain spot order";
  }
  if (present(orderCharisma)) {
    return "Order charisma alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientCharisma)) {
    return "Client charisma alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
