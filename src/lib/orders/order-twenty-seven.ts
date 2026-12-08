/** Refuse order-twenty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twentySeven, orderTwentySeven, or
 * clientTwentySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty-seven, so a twenty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty-seven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentySevenReason(
  twentySeven?: unknown,
  orderTwentySeven?: unknown,
  clientTwentySeven?: unknown,
): string | null {
  if (present(twentySeven)) {
    return "Order twenty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwentySeven)) {
    return "Order twenty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwentySeven)) {
    return "Client twenty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
