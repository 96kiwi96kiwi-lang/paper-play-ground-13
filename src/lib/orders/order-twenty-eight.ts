/** Refuse order-twenty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twentyEight, orderTwentyEight, or
 * clientTwentyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty-eight, so a twenty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty-eight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentyEightReason(
  twentyEight?: unknown,
  orderTwentyEight?: unknown,
  clientTwentyEight?: unknown,
): string | null {
  if (present(twentyEight)) {
    return "Order twenty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwentyEight)) {
    return "Order twenty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwentyEight)) {
    return "Client twenty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
