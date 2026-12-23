/** Refuse order-one-hundred-ninety-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetyFive, orderOneHundredNinetyFive, or
 * clientOneHundredNinetyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-five, so a one-hundred-ninety-five intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetyFiveReason(
  oneHundredNinetyFive?: unknown,
  orderOneHundredNinetyFive?: unknown,
  clientOneHundredNinetyFive?: unknown,
): string | null {
  if (present(oneHundredNinetyFive)) {
    return "Order one-hundred-ninety-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetyFive)) {
    return "Order one-hundred-ninety-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetyFive)) {
    return "Client one-hundred-ninety-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
