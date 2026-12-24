/** Refuse order-two-hundred-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredFive, orderTwoHundredFive, or
 * clientTwoHundredFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-five, so a two-hundred-five intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredFiveReason(
  twoHundredFive?: unknown,
  orderTwoHundredFive?: unknown,
  clientTwoHundredFive?: unknown,
): string | null {
  if (present(twoHundredFive)) {
    return "Order two-hundred-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredFive)) {
    return "Order two-hundred-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredFive)) {
    return "Client two-hundred-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
