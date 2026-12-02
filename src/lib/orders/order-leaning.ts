/** Refuse order-leaning flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present leaning, orderLeaning, or
 * clientLeaning is refused: placeLimitOrder / placeMarketOrder do not set an
 * order leaning, so a leaning intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderLeaningReason(
  leaning?: unknown,
  orderLeaning?: unknown,
  clientLeaning?: unknown,
): string | null {
  if (present(leaning)) {
    return "Order leaning is not supported; the adapter would place a plain spot order";
  }
  if (present(orderLeaning)) {
    return "Order leaning alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientLeaning)) {
    return "Client leaning alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
