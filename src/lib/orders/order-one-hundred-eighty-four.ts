/** Refuse order-one-hundred-eighty-four flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightyFour, orderOneHundredEightyFour, or
 * clientOneHundredEightyFour is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-four, so a one-hundred-eighty-four intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightyFour is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightyFourReason(
  oneHundredEightyFour?: unknown,
  orderOneHundredEightyFour?: unknown,
  clientOneHundredEightyFour?: unknown,
): string | null {
  if (present(oneHundredEightyFour)) {
    return "Order one-hundred-eighty-four is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightyFour)) {
    return "Order one-hundred-eighty-four alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightyFour)) {
    return "Client one-hundred-eighty-four alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
