/** Refuse order-lack flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present lack, orderLack, or
 * clientLack is refused: placeLimitOrder / placeMarketOrder do not set an
 * order lack, so a lack intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderLackReason(
  lack?: unknown,
  orderLack?: unknown,
  clientLack?: unknown,
): string | null {
  if (present(lack)) {
    return "Order lack is not supported; the adapter would place a plain spot order";
  }
  if (present(orderLack)) {
    return "Order lack alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientLack)) {
    return "Client lack alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
