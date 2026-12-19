/** Refuse order-one-hundred-fifty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftyTwo, orderOneHundredFiftyTwo, or
 * clientOneHundredFiftyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-two, so a one-hundred-fifty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftyTwoReason(
  oneHundredFiftyTwo?: unknown,
  orderOneHundredFiftyTwo?: unknown,
  clientOneHundredFiftyTwo?: unknown,
): string | null {
  if (present(oneHundredFiftyTwo)) {
    return "Order one-hundred-fifty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftyTwo)) {
    return "Order one-hundred-fifty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftyTwo)) {
    return "Client one-hundred-fifty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
