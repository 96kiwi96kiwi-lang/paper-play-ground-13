/** Refuse order-one-hundred-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFive, orderOneHundredFive, or
 * clientOneHundredFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-five, so a one-hundred-five intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiveReason(
  oneHundredFive?: unknown,
  orderOneHundredFive?: unknown,
  clientOneHundredFive?: unknown,
): string | null {
  if (present(oneHundredFive)) {
    return "Order one-hundred-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFive)) {
    return "Order one-hundred-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFive)) {
    return "Client one-hundred-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
