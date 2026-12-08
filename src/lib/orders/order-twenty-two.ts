/** Refuse order-twenty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twentyTwo, orderTwentyTwo, or
 * clientTwentyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty-two, so a twenty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty-two is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentyTwoReason(
  twentyTwo?: unknown,
  orderTwentyTwo?: unknown,
  clientTwentyTwo?: unknown,
): string | null {
  if (present(twentyTwo)) {
    return "Order twenty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwentyTwo)) {
    return "Order twenty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwentyTwo)) {
    return "Client twenty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
