/** Refuse order-one-hundred-forty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFortyOne, orderOneHundredFortyOne, or
 * clientOneHundredFortyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty-one, so a one-hundred-forty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFortyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortyOneReason(
  oneHundredFortyOne?: unknown,
  orderOneHundredFortyOne?: unknown,
  clientOneHundredFortyOne?: unknown,
): string | null {
  if (present(oneHundredFortyOne)) {
    return "Order one-hundred-forty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFortyOne)) {
    return "Order one-hundred-forty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFortyOne)) {
    return "Client one-hundred-forty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
