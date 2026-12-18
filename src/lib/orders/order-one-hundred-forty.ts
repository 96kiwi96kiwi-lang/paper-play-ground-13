/** Refuse order-one-hundred-forty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredForty, orderOneHundredForty, or
 * clientOneHundredForty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty, so a one-hundred-forty intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredForty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortyReason(
  oneHundredForty?: unknown,
  orderOneHundredForty?: unknown,
  clientOneHundredForty?: unknown,
): string | null {
  if (present(oneHundredForty)) {
    return "Order one-hundred-forty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredForty)) {
    return "Order one-hundred-forty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredForty)) {
    return "Client one-hundred-forty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
