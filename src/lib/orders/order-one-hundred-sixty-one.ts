/** Refuse order-one-hundred-sixty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixtyOne, orderOneHundredSixtyOne, or
 * clientOneHundredSixtyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixty-one, so a one-hundred-sixty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixtyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixtyOneReason(
  oneHundredSixtyOne?: unknown,
  orderOneHundredSixtyOne?: unknown,
  clientOneHundredSixtyOne?: unknown,
): string | null {
  if (present(oneHundredSixtyOne)) {
    return "Order one-hundred-sixty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixtyOne)) {
    return "Order one-hundred-sixty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixtyOne)) {
    return "Client one-hundred-sixty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
