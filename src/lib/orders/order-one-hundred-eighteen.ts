/** Refuse order-one-hundred-eighteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEighteen, orderOneHundredEighteen, or
 * clientOneHundredEighteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighteen, so a one-hundred-eighteen intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEighteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEighteenReason(
  oneHundredEighteen?: unknown,
  orderOneHundredEighteen?: unknown,
  clientOneHundredEighteen?: unknown,
): string | null {
  if (present(oneHundredEighteen)) {
    return "Order one-hundred-eighteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEighteen)) {
    return "Order one-hundred-eighteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEighteen)) {
    return "Client one-hundred-eighteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
