/** Refuse order-one-hundred-eighty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightyTwo, orderOneHundredEightyTwo, or
 * clientOneHundredEightyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-two, so a one-hundred-eighty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightyTwo is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightyTwoReason(
  oneHundredEightyTwo?: unknown,
  orderOneHundredEightyTwo?: unknown,
  clientOneHundredEightyTwo?: unknown,
): string | null {
  if (present(oneHundredEightyTwo)) {
    return "Order one-hundred-eighty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightyTwo)) {
    return "Order one-hundred-eighty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightyTwo)) {
    return "Client one-hundred-eighty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
