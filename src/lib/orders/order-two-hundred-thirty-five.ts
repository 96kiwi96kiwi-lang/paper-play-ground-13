/** Refuse order-two-hundred-thirty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThirtyFive, orderTwoHundredThirtyFive, or
 * clientTwoHundredThirtyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-thirty-five, so a two-hundred-thirty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThirtyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThirtyFiveReason(
  twoHundredThirtyFive?: unknown,
  orderTwoHundredThirtyFive?: unknown,
  clientTwoHundredThirtyFive?: unknown,
): string | null {
  if (present(twoHundredThirtyFive)) {
    return "Order two-hundred-thirty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThirtyFive)) {
    return "Order two-hundred-thirty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThirtyFive)) {
    return "Client two-hundred-thirty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
