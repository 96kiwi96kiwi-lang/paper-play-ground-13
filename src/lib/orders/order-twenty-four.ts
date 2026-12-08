/** Refuse order-twenty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twentyFour, orderTwentyFour, or
 * clientTwentyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty-four, so a twenty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty-four is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentyFourReason(
  twentyFour?: unknown,
  orderTwentyFour?: unknown,
  clientTwentyFour?: unknown,
): string | null {
  if (present(twentyFour)) {
    return "Order twenty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwentyFour)) {
    return "Order twenty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwentyFour)) {
    return "Client twenty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
