/** Refuse order-one-hundred-twenty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentyOne, orderOneHundredTwentyOne, or
 * clientOneHundredTwentyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-one, so a one-hundred-twenty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentyOneReason(
  oneHundredTwentyOne?: unknown,
  orderOneHundredTwentyOne?: unknown,
  clientOneHundredTwentyOne?: unknown,
): string | null {
  if (present(oneHundredTwentyOne)) {
    return "Order one-hundred-twenty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentyOne)) {
    return "Order one-hundred-twenty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentyOne)) {
    return "Client one-hundred-twenty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
