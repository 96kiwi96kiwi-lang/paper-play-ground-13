/** Refuse order-one-hundred-seventy flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventy, orderOneHundredSeventy, or
 * clientOneHundredSeventy is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy, so a one-hundred-seventy intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventy is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventyReason(
  oneHundredSeventy?: unknown,
  orderOneHundredSeventy?: unknown,
  clientOneHundredSeventy?: unknown,
): string | null {
  if (present(oneHundredSeventy)) {
    return "Order one-hundred-seventy is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventy)) {
    return "Order one-hundred-seventy alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventy)) {
    return "Client one-hundred-seventy alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
