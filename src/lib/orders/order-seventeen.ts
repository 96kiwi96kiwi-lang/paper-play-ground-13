/** Refuse order-seventeen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present seventeen, orderSeventeen, or
 * clientSeventeen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order seventeen, so a seventeen intent would be ignored and the order would rest or
 * fill as a plain spot order. Seventeen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSeventeenReason(
  seventeen?: unknown,
  orderSeventeen?: unknown,
  clientSeventeen?: unknown,
): string | null {
  if (present(seventeen)) {
    return "Order seventeen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSeventeen)) {
    return "Order seventeen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSeventeen)) {
    return "Client seventeen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
