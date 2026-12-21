/** Refuse order-one-hundred-seventy-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventyEight, orderOneHundredSeventyEight, or
 * clientOneHundredSeventyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-eight, so a one-hundred-seventy-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyEightReason(
  oneHundredSeventyEight?: unknown,
  orderOneHundredSeventyEight?: unknown,
  clientOneHundredSeventyEight?: unknown,
): string | null {
  if (present(oneHundredSeventyEight)) {
    return "Order one-hundred-seventy-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventyEight)) {
    return "Order one-hundred-seventy-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventyEight)) {
    return "Client one-hundred-seventy-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
