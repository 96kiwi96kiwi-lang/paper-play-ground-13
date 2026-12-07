/** Refuse order-fifteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fifteen, orderFifteen, or
 * clientFifteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifteen, so a fifteen intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFifteenReason(
  fifteen?: unknown,
  orderFifteen?: unknown,
  clientFifteen?: unknown,
): string | null {
  if (present(fifteen)) {
    return "Order fifteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFifteen)) {
    return "Order fifteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFifteen)) {
    return "Client fifteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
