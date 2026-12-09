/** Refuse order-thirty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtyTwo, orderThirtyTwo, or
 * clientThirtyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-two, so a thirty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-two is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyTwoReason(
  thirtyTwo?: unknown,
  orderThirtyTwo?: unknown,
  clientThirtyTwo?: unknown,
): string | null {
  if (present(thirtyTwo)) {
    return "Order thirty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtyTwo)) {
    return "Order thirty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtyTwo)) {
    return "Client thirty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
