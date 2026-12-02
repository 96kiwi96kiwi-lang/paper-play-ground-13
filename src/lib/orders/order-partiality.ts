/** Refuse order-partiality flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present partiality, orderPartiality, or
 * clientPartiality is refused: placeLimitOrder / placeMarketOrder do not set an
 * order partiality, so a partiality intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPartialityReason(
  partiality?: unknown,
  orderPartiality?: unknown,
  clientPartiality?: unknown,
): string | null {
  if (present(partiality)) {
    return "Order partiality is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPartiality)) {
    return "Order partiality alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPartiality)) {
    return "Client partiality alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
