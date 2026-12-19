/** Refuse order-one-hundred-fifty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftyFour, orderOneHundredFiftyFour, or
 * clientOneHundredFiftyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-four, so a one-hundred-fifty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftyFourReason(
  oneHundredFiftyFour?: unknown,
  orderOneHundredFiftyFour?: unknown,
  clientOneHundredFiftyFour?: unknown,
): string | null {
  if (present(oneHundredFiftyFour)) {
    return "Order one-hundred-fifty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftyFour)) {
    return "Order one-hundred-fifty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftyFour)) {
    return "Client one-hundred-fifty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
