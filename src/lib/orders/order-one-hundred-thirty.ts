/** Refuse order-one-hundred-thirty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirty, orderOneHundredThirty, or
 * clientOneHundredThirty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty, so a one-hundred-thirty intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtyReason(
  oneHundredThirty?: unknown,
  orderOneHundredThirty?: unknown,
  clientOneHundredThirty?: unknown,
): string | null {
  if (present(oneHundredThirty)) {
    return "Order one-hundred-thirty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirty)) {
    return "Order one-hundred-thirty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirty)) {
    return "Client one-hundred-thirty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
