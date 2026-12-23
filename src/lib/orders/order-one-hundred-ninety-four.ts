/** Refuse order-one-hundred-ninety-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetyFour, orderOneHundredNinetyFour, or
 * clientOneHundredNinetyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-four, so a one-hundred-ninety-four intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetyFourReason(
  oneHundredNinetyFour?: unknown,
  orderOneHundredNinetyFour?: unknown,
  clientOneHundredNinetyFour?: unknown,
): string | null {
  if (present(oneHundredNinetyFour)) {
    return "Order one-hundred-ninety-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetyFour)) {
    return "Order one-hundred-ninety-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetyFour)) {
    return "Client one-hundred-ninety-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
