/** Refuse order-one-hundred-sixty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixtyTwo, orderOneHundredSixtyTwo, or
 * clientOneHundredSixtyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixty-two, so a one-hundred-sixty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixtyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixtyTwoReason(
  oneHundredSixtyTwo?: unknown,
  orderOneHundredSixtyTwo?: unknown,
  clientOneHundredSixtyTwo?: unknown,
): string | null {
  if (present(oneHundredSixtyTwo)) {
    return "Order one-hundred-sixty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixtyTwo)) {
    return "Order one-hundred-sixty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixtyTwo)) {
    return "Client one-hundred-sixty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
