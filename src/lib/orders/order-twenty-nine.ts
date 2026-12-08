/** Refuse order-twenty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twentyNine, orderTwentyNine, or
 * clientTwentyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty-nine, so a twenty-nine intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty-nine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentyNineReason(
  twentyNine?: unknown,
  orderTwentyNine?: unknown,
  clientTwentyNine?: unknown,
): string | null {
  if (present(twentyNine)) {
    return "Order twenty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwentyNine)) {
    return "Order twenty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwentyNine)) {
    return "Client twenty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
