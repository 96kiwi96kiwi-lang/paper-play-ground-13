/** Refuse order-one-hundred-eighty-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightyOne, orderOneHundredEightyOne, or
 * clientOneHundredEightyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-one, so a one-hundred-eighty-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightyOneReason(
  oneHundredEightyOne?: unknown,
  orderOneHundredEightyOne?: unknown,
  clientOneHundredEightyOne?: unknown,
): string | null {
  if (present(oneHundredEightyOne)) {
    return "Order one-hundred-eighty-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightyOne)) {
    return "Order one-hundred-eighty-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightyOne)) {
    return "Client one-hundred-eighty-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
