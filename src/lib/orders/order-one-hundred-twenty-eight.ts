/** Refuse order-one-hundred-twenty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentyEight, orderOneHundredTwentyEight, or
 * clientOneHundredTwentyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-eight, so a one-hundred-twenty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentyEight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentyEightReason(
  oneHundredTwentyEight?: unknown,
  orderOneHundredTwentyEight?: unknown,
  clientOneHundredTwentyEight?: unknown,
): string | null {
  if (present(oneHundredTwentyEight)) {
    return "Order one-hundred-twenty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentyEight)) {
    return "Order one-hundred-twenty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentyEight)) {
    return "Client one-hundred-twenty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
