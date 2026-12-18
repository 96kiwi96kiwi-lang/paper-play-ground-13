/** Refuse order-one-hundred-forty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFortyTwo, orderOneHundredFortyTwo, or
 * clientOneHundredFortyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty-two, so a one-hundred-forty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFortyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortyTwoReason(
  oneHundredFortyTwo?: unknown,
  orderOneHundredFortyTwo?: unknown,
  clientOneHundredFortyTwo?: unknown,
): string | null {
  if (present(oneHundredFortyTwo)) {
    return "Order one-hundred-forty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFortyTwo)) {
    return "Order one-hundred-forty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFortyTwo)) {
    return "Client one-hundred-forty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
