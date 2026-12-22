/** Refuse order-one-hundred-ninety-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetyTwo, orderOneHundredNinetyTwo, or
 * clientOneHundredNinetyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-two, so a one-hundred-ninety-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetyTwoReason(
  oneHundredNinetyTwo?: unknown,
  orderOneHundredNinetyTwo?: unknown,
  clientOneHundredNinetyTwo?: unknown,
): string | null {
  if (present(oneHundredNinetyTwo)) {
    return "Order one-hundred-ninety-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetyTwo)) {
    return "Order one-hundred-ninety-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetyTwo)) {
    return "Client one-hundred-ninety-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
