/** Refuse order-one-hundred-sixty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixtyEight, orderOneHundredSixtyEight, or
 * clientOneHundredSixtyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixty-eight, so a one-hundred-sixty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixtyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixtyEightReason(
  oneHundredSixtyEight?: unknown,
  orderOneHundredSixtyEight?: unknown,
  clientOneHundredSixtyEight?: unknown,
): string | null {
  if (present(oneHundredSixtyEight)) {
    return "Order one-hundred-sixty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixtyEight)) {
    return "Order one-hundred-sixty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixtyEight)) {
    return "Client one-hundred-sixty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
