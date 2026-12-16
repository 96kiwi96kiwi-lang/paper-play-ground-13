/** Refuse order-one-hundred-twenty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwentyTwo, orderOneHundredTwentyTwo, or
 * clientOneHundredTwentyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-twenty-two, so a one-hundred-twenty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwentyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwentyTwoReason(
  oneHundredTwentyTwo?: unknown,
  orderOneHundredTwentyTwo?: unknown,
  clientOneHundredTwentyTwo?: unknown,
): string | null {
  if (present(oneHundredTwentyTwo)) {
    return "Order one-hundred-twenty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwentyTwo)) {
    return "Order one-hundred-twenty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwentyTwo)) {
    return "Client one-hundred-twenty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
