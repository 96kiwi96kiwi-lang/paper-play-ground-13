/** Refuse order-charm flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present charm, orderCharm, or
 * clientCharm is refused: placeLimitOrder / placeMarketOrder do not set an
 * order charm, so a charm intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderCharmReason(
  charm?: unknown,
  orderCharm?: unknown,
  clientCharm?: unknown,
): string | null {
  if (present(charm)) {
    return "Order charm is not supported; the adapter would place a plain spot order";
  }
  if (present(orderCharm)) {
    return "Order charm alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientCharm)) {
    return "Client charm alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
