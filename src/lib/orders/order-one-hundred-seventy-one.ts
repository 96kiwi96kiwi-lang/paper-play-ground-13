/** Refuse order-one-hundred-seventy-one flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventyOne, orderOneHundredSeventyOne, or
 * clientOneHundredSeventyOne is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-one, so a one-hundred-seventy-one intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventyOne is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyOneReason(
  oneHundredSeventyOne?: unknown,
  orderOneHundredSeventyOne?: unknown,
  clientOneHundredSeventyOne?: unknown,
): string | null {
  if (present(oneHundredSeventyOne)) {
    return "Order one-hundred-seventy-one is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventyOne)) {
    return "Order one-hundred-seventy-one alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventyOne)) {
    return "Client one-hundred-seventy-one alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
