/** Refuse order-twenty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twenty, orderTwenty, or
 * clientTwenty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty, so a twenty intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentyReason(
  twenty?: unknown,
  orderTwenty?: unknown,
  clientTwenty?: unknown,
): string | null {
  if (present(twenty)) {
    return "Order twenty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwenty)) {
    return "Order twenty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwenty)) {
    return "Client twenty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
