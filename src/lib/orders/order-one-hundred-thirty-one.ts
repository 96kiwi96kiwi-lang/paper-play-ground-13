/** Refuse order-one-hundred-thirty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtyOne, orderOneHundredThirtyOne, or
 * clientOneHundredThirtyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-one, so a one-hundred-thirty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtyOneReason(
  oneHundredThirtyOne?: unknown,
  orderOneHundredThirtyOne?: unknown,
  clientOneHundredThirtyOne?: unknown,
): string | null {
  if (present(oneHundredThirtyOne)) {
    return "Order one-hundred-thirty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtyOne)) {
    return "Order one-hundred-thirty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtyOne)) {
    return "Client one-hundred-thirty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
