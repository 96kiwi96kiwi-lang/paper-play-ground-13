/** Refuse order-affinity flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present affinity, orderAffinity, or
 * clientAffinity is refused: placeLimitOrder / placeMarketOrder do not set an
 * order affinity, so an affinity intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderAffinityReason(
  affinity?: unknown,
  orderAffinity?: unknown,
  clientAffinity?: unknown,
): string | null {
  if (present(affinity)) {
    return "Order affinity is not supported; the adapter would place a plain spot order";
  }
  if (present(orderAffinity)) {
    return "Order affinity alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientAffinity)) {
    return "Client affinity alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
