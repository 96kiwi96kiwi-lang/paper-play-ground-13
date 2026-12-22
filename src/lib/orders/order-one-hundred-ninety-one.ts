/** Refuse order-one-hundred-ninety-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetyOne, orderOneHundredNinetyOne, or
 * clientOneHundredNinetyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-one, so a one-hundred-ninety-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetyOneReason(
  oneHundredNinetyOne?: unknown,
  orderOneHundredNinetyOne?: unknown,
  clientOneHundredNinetyOne?: unknown,
): string | null {
  if (present(oneHundredNinetyOne)) {
    return "Order one-hundred-ninety-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetyOne)) {
    return "Order one-hundred-ninety-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetyOne)) {
    return "Client one-hundred-ninety-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
