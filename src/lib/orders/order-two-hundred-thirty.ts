/** Refuse order-two-hundred-thirty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present twoHundredThirty, orderTwoHundredThirty, or
 * clientTwoHundredThirty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order two-hundred-thirty, so a two-hundred-thirty intent would be ignored and the order would rest or
 * fill as a plain spot order. TwoHundredThirty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTwoHundredThirtyReason(
  twoHundredThirty?: unknown,
  orderTwoHundredThirty?: unknown,
  clientTwoHundredThirty?: unknown,
): string | null {
  if (present(twoHundredThirty)) {
    return "Order two-hundred-thirty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTwoHundredThirty)) {
    return "Order two-hundred-thirty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTwoHundredThirty)) {
    return "Client two-hundred-thirty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
