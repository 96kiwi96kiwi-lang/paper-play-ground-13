/** Refuse order-absence flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present absence, orderAbsence, or
 * clientAbsence is refused: placeLimitOrder / placeMarketOrder do not set an
 * order absence, so an absence intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderAbsenceReason(
  absence?: unknown,
  orderAbsence?: unknown,
  clientAbsence?: unknown,
): string | null {
  if (present(absence)) {
    return "Order absence is not supported; the adapter would place a plain spot order";
  }
  if (present(orderAbsence)) {
    return "Order absence alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientAbsence)) {
    return "Client absence alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
