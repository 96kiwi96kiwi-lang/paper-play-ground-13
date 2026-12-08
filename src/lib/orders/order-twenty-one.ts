/** Refuse order-twenty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twentyOne, orderTwentyOne, or
 * clientTwentyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order twenty-one, so a twenty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. Twenty-one is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwentyOneReason(
  twentyOne?: unknown,
  orderTwentyOne?: unknown,
  clientTwentyOne?: unknown,
): string | null {
  if (present(twentyOne)) {
    return "Order twenty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwentyOne)) {
    return "Order twenty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwentyOne)) {
    return "Client twenty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
