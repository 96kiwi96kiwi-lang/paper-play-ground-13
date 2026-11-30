/** Refuse order-drill flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present drill, orderDrill, or
 * clientDrill is refused: placeLimitOrder / placeMarketOrder do not set an
 * order drill, so a drill intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderDrillReason(
  drill?: unknown,
  orderDrill?: unknown,
  clientDrill?: unknown,
): string | null {
  if (present(drill)) {
    return "Order drill is not supported; the adapter would place a plain spot order";
  }
  if (present(orderDrill)) {
    return "Order drill alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientDrill)) {
    return "Client drill alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
