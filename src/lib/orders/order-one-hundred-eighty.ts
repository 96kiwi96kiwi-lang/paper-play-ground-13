/** Refuse order-one-hundred-eighty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEighty, orderOneHundredEighty, or
 * clientOneHundredEighty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty, so a one-hundred-eighty intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEighty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightyReason(
  oneHundredEighty?: unknown,
  orderOneHundredEighty?: unknown,
  clientOneHundredEighty?: unknown,
): string | null {
  if (present(oneHundredEighty)) {
    return "Order one-hundred-eighty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEighty)) {
    return "Order one-hundred-eighty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEighty)) {
    return "Client one-hundred-eighty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
