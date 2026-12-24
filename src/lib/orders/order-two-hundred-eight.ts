/** Refuse order-two-hundred-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredEight, orderTwoHundredEight, or
 * clientTwoHundredEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-eight, so a two-hundred-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredEightReason(
  twoHundredEight?: unknown,
  orderTwoHundredEight?: unknown,
  clientTwoHundredEight?: unknown,
): string | null {
  if (present(twoHundredEight)) {
    return "Order two-hundred-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredEight)) {
    return "Order two-hundred-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredEight)) {
    return "Client two-hundred-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
