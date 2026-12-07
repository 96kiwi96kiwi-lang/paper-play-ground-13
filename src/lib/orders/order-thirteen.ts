/** Refuse order-thirteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirteen, orderThirteen, or
 * clientThirteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirteen, so a thirteen intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirteenReason(
  thirteen?: unknown,
  orderThirteen?: unknown,
  clientThirteen?: unknown,
): string | null {
  if (present(thirteen)) {
    return "Order thirteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirteen)) {
    return "Order thirteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirteen)) {
    return "Client thirteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
