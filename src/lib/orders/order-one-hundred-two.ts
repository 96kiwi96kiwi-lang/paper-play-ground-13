/** Refuse order-one-hundred-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTwo, orderOneHundredTwo, or
 * clientOneHundredTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-two, so a one-hundred-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTwoReason(
  oneHundredTwo?: unknown,
  orderOneHundredTwo?: unknown,
  clientOneHundredTwo?: unknown,
): string | null {
  if (present(oneHundredTwo)) {
    return "Order one-hundred-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTwo)) {
    return "Order one-hundred-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTwo)) {
    return "Client one-hundred-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
