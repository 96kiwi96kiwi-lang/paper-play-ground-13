/** Refuse order-fourteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fourteen, orderFourteen, or
 * clientFourteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fourteen, so a fourteen intent would be ignored and the order would rest or
 * fill as a plain spot order. Fourteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFourteenReason(
  fourteen?: unknown,
  orderFourteen?: unknown,
  clientFourteen?: unknown,
): string | null {
  if (present(fourteen)) {
    return "Order fourteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFourteen)) {
    return "Order fourteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFourteen)) {
    return "Client fourteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
