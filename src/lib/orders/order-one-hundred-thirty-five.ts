/** Refuse order-one-hundred-thirty-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtyFive, orderOneHundredThirtyFive, or
 * clientOneHundredThirtyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-five, so a one-hundred-thirty-five intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtyFiveReason(
  oneHundredThirtyFive?: unknown,
  orderOneHundredThirtyFive?: unknown,
  clientOneHundredThirtyFive?: unknown,
): string | null {
  if (present(oneHundredThirtyFive)) {
    return "Order one-hundred-thirty-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtyFive)) {
    return "Order one-hundred-thirty-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtyFive)) {
    return "Client one-hundred-thirty-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
