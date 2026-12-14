/** Refuse order-one-hundred-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredOne, orderOneHundredOne, or
 * clientOneHundredOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-one, so a one-hundred-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredOneReason(
  oneHundredOne?: unknown,
  orderOneHundredOne?: unknown,
  clientOneHundredOne?: unknown,
): string | null {
  if (present(oneHundredOne)) {
    return "Order one-hundred-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredOne)) {
    return "Order one-hundred-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredOne)) {
    return "Client one-hundred-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
