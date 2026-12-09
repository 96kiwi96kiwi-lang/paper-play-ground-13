/** Refuse order-thirty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present thirtyFive, orderThirtyFive, or
 * clientThirtyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order thirty-five, so a thirty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. Thirty-five is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderThirtyFiveReason(
  thirtyFive?: unknown,
  orderThirtyFive?: unknown,
  clientThirtyFive?: unknown,
): string | null {
  if (present(thirtyFive)) {
    return "Order thirty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderThirtyFive)) {
    return "Order thirty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientThirtyFive)) {
    return "Client thirty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
