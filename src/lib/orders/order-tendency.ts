/** Refuse order-tendency flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present tendency, orderTendency, or
 * clientTendency is refused: placeLimitOrder / placeMarketOrder do not set an
 * order tendency, so a tendency intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTendencyReason(
  tendency?: unknown,
  orderTendency?: unknown,
  clientTendency?: unknown,
): string | null {
  if (present(tendency)) {
    return "Order tendency is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTendency)) {
    return "Order tendency alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTendency)) {
    return "Client tendency alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
