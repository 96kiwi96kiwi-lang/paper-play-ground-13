/** Refuse order-emptiness flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present emptiness, orderEmptiness, or
 * clientEmptiness is refused: placeLimitOrder / placeMarketOrder do not set an
 * order emptiness, so an emptiness intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEmptinessReason(
  emptiness?: unknown,
  orderEmptiness?: unknown,
  clientEmptiness?: unknown,
): string | null {
  if (present(emptiness)) {
    return "Order emptiness is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEmptiness)) {
    return "Order emptiness alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEmptiness)) {
    return "Client emptiness alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
