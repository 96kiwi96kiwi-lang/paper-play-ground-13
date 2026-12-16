/** Refuse order-one-hundred-twenty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentyFour, orderOneHundredTwentyFour, or
 * clientOneHundredTwentyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-four, so a one-hundred-twenty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentyFourReason(
  oneHundredTwentyFour?: unknown,
  orderOneHundredTwentyFour?: unknown,
  clientOneHundredTwentyFour?: unknown,
): string | null {
  if (present(oneHundredTwentyFour)) {
    return "Order one-hundred-twenty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentyFour)) {
    return "Order one-hundred-twenty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentyFour)) {
    return "Client one-hundred-twenty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
