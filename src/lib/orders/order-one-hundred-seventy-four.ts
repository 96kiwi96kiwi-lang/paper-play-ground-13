/** Refuse order-one-hundred-seventy-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventyFour, orderOneHundredSeventyFour, or
 * clientOneHundredSeventyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-four, so a one-hundred-seventy-four intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyFourReason(
  oneHundredSeventyFour?: unknown,
  orderOneHundredSeventyFour?: unknown,
  clientOneHundredSeventyFour?: unknown,
): string | null {
  if (present(oneHundredSeventyFour)) {
    return "Order one-hundred-seventy-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventyFour)) {
    return "Order one-hundred-seventy-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventyFour)) {
    return "Client one-hundred-seventy-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
