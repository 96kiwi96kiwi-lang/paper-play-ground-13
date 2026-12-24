/** Refuse order-two-hundred-twelve flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredTwelve, orderTwoHundredTwelve, or
 * clientTwoHundredTwelve is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-twelve, so a two-hundred-twelve intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredTwelve is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredTwelveReason(
  twoHundredTwelve?: unknown,
  orderTwoHundredTwelve?: unknown,
  clientTwoHundredTwelve?: unknown,
): string | null {
  if (present(twoHundredTwelve)) {
    return "Order two-hundred-twelve is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredTwelve)) {
    return "Order two-hundred-twelve alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredTwelve)) {
    return "Client two-hundred-twelve alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
