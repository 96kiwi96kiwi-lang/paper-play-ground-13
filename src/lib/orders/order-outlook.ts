/** Refuse order-outlook flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present outlook, orderOutlook, or
 * clientOutlook is refused: placeLimitOrder / placeMarketOrder do not set an
 * order outlook, so an outlook intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOutlookReason(
  outlook?: unknown,
  orderOutlook?: unknown,
  clientOutlook?: unknown,
): string | null {
  if (present(outlook)) {
    return "Order outlook is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOutlook)) {
    return "Order outlook alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOutlook)) {
    return "Client outlook alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
