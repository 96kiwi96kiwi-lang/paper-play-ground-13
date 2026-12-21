/** Refuse order-one-hundred-seventy-five flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventyFive, orderOneHundredSeventyFive, or
 * clientOneHundredSeventyFive is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-five, so a one-hundred-seventy-five intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventyFive is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyFiveReason(
  oneHundredSeventyFive?: unknown,
  orderOneHundredSeventyFive?: unknown,
  clientOneHundredSeventyFive?: unknown,
): string | null {
  if (present(oneHundredSeventyFive)) {
    return "Order one-hundred-seventy-five is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventyFive)) {
    return "Order one-hundred-seventy-five alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventyFive)) {
    return "Client one-hundred-seventy-five alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
