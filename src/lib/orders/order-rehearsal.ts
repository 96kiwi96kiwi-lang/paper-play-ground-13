/** Refuse order-rehearsal flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present rehearsal, orderRehearsal, or
 * clientRehearsal is refused: placeLimitOrder / placeMarketOrder do not set an
 * order rehearsal, so a rehearsal intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderRehearsalReason(
  rehearsal?: unknown,
  orderRehearsal?: unknown,
  clientRehearsal?: unknown,
): string | null {
  if (present(rehearsal)) {
    return "Order rehearsal is not supported; the adapter would place a plain spot order";
  }
  if (present(orderRehearsal)) {
    return "Order rehearsal alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientRehearsal)) {
    return "Client rehearsal alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
