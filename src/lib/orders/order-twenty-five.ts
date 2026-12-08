/** Refuse order-twenty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twentyFive, orderTwentyFive, or
 * clientTwentyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty-five, so a twenty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty-five is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentyFiveReason(
  twentyFive?: unknown,
  orderTwentyFive?: unknown,
  clientTwentyFive?: unknown,
): string | null {
  if (present(twentyFive)) {
    return "Order twenty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwentyFive)) {
    return "Order twenty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwentyFive)) {
    return "Client twenty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
