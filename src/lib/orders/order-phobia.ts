/** Refuse order-phobia flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present phobia, orderPhobia, or
 * clientPhobia is refused: placeLimitOrder / placeMarketOrder do not set an
 * order phobia, so a phobia intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPhobiaReason(
  phobia?: unknown,
  orderPhobia?: unknown,
  clientPhobia?: unknown,
): string | null {
  if (present(phobia)) {
    return "Order phobia is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPhobia)) {
    return "Order phobia alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPhobia)) {
    return "Client phobia alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
