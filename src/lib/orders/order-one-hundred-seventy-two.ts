/** Refuse order-one-hundred-seventy-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventyTwo, orderOneHundredSeventyTwo, or
 * clientOneHundredSeventyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-two, so a one-hundred-seventy-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyTwoReason(
  oneHundredSeventyTwo?: unknown,
  orderOneHundredSeventyTwo?: unknown,
  clientOneHundredSeventyTwo?: unknown,
): string | null {
  if (present(oneHundredSeventyTwo)) {
    return "Order one-hundred-seventy-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventyTwo)) {
    return "Order one-hundred-seventy-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventyTwo)) {
    return "Client one-hundred-seventy-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
