/** Refuse order-nineteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present nineteen, orderNineteen, or
 * clientNineteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order nineteen, so a nineteen intent would be ignored and the order would rest or
 * fill as a plain spot order. Nineteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNineteenReason(
  nineteen?: unknown,
  orderNineteen?: unknown,
  clientNineteen?: unknown,
): string | null {
  if (present(nineteen)) {
    return "Order nineteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNineteen)) {
    return "Order nineteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNineteen)) {
    return "Client nineteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
