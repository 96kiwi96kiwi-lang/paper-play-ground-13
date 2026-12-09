/** Refuse order-thirty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtyEight, orderThirtyEight, or
 * clientThirtyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-eight, so a thirty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-eight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyEightReason(
  thirtyEight?: unknown,
  orderThirtyEight?: unknown,
  clientThirtyEight?: unknown,
): string | null {
  if (present(thirtyEight)) {
    return "Order thirty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtyEight)) {
    return "Order thirty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtyEight)) {
    return "Client thirty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
