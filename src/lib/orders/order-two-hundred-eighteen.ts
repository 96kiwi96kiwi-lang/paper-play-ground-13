/** Refuse order-two-hundred-eighteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredEighteen, orderTwoHundredEighteen, or
 * clientTwoHundredEighteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-eighteen, so a two-hundred-eighteen intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredEighteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredEighteenReason(
  twoHundredEighteen?: unknown,
  orderTwoHundredEighteen?: unknown,
  clientTwoHundredEighteen?: unknown,
): string | null {
  if (present(twoHundredEighteen)) {
    return "Order two-hundred-eighteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredEighteen)) {
    return "Order two-hundred-eighteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredEighteen)) {
    return "Client two-hundred-eighteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
