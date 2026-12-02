/** Refuse order-inclination flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present inclination, orderInclination, or
 * clientInclination is refused: placeLimitOrder / placeMarketOrder do not set an
 * order inclination, so an inclination intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderInclinationReason(
  inclination?: unknown,
  orderInclination?: unknown,
  clientInclination?: unknown,
): string | null {
  if (present(inclination)) {
    return "Order inclination is not supported; the adapter would place a plain spot order";
  }
  if (present(orderInclination)) {
    return "Order inclination alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientInclination)) {
    return "Client inclination alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
