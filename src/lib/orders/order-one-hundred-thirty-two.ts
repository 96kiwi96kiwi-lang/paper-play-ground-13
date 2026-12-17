/** Refuse order-one-hundred-thirty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtyTwo, orderOneHundredThirtyTwo, or
 * clientOneHundredThirtyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-two, so a one-hundred-thirty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtyTwoReason(
  oneHundredThirtyTwo?: unknown,
  orderOneHundredThirtyTwo?: unknown,
  clientOneHundredThirtyTwo?: unknown,
): string | null {
  if (present(oneHundredThirtyTwo)) {
    return "Order one-hundred-thirty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtyTwo)) {
    return "Order one-hundred-thirty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtyTwo)) {
    return "Client one-hundred-thirty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
