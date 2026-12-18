/** Refuse order-one-hundred-forty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFortyFive, orderOneHundredFortyFive, or
 * clientOneHundredFortyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty-five, so a one-hundred-forty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFortyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortyFiveReason(
  oneHundredFortyFive?: unknown,
  orderOneHundredFortyFive?: unknown,
  clientOneHundredFortyFive?: unknown,
): string | null {
  if (present(oneHundredFortyFive)) {
    return "Order one-hundred-forty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFortyFive)) {
    return "Order one-hundred-forty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFortyFive)) {
    return "Client one-hundred-forty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
