/** Refuse order-one-hundred-fifty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftyFive, orderOneHundredFiftyFive, or
 * clientOneHundredFiftyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-five, so a one-hundred-fifty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftyFiveReason(
  oneHundredFiftyFive?: unknown,
  orderOneHundredFiftyFive?: unknown,
  clientOneHundredFiftyFive?: unknown,
): string | null {
  if (present(oneHundredFiftyFive)) {
    return "Order one-hundred-fifty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftyFive)) {
    return "Order one-hundred-fifty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftyFive)) {
    return "Client one-hundred-fifty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
