/** Refuse order-one-hundred-eighty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightyFive, orderOneHundredEightyFive, or
 * clientOneHundredEightyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-five, so a one-hundred-eighty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightyFiveReason(
  oneHundredEightyFive?: unknown,
  orderOneHundredEightyFive?: unknown,
  clientOneHundredEightyFive?: unknown,
): string | null {
  if (present(oneHundredEightyFive)) {
    return "Order one-hundred-eighty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightyFive)) {
    return "Order one-hundred-eighty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightyFive)) {
    return "Client one-hundred-eighty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
