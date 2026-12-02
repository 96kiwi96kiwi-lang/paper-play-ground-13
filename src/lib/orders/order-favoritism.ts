/** Refuse order-favoritism flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present favoritism, orderFavoritism, or
 * clientFavoritism is refused: placeLimitOrder / placeMarketOrder do not set an
 * order favoritism, so a favoritism intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFavoritismReason(
  favoritism?: unknown,
  orderFavoritism?: unknown,
  clientFavoritism?: unknown,
): string | null {
  if (present(favoritism)) {
    return "Order favoritism is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFavoritism)) {
    return "Order favoritism alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFavoritism)) {
    return "Client favoritism alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
