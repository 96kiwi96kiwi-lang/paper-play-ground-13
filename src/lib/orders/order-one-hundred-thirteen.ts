/** Refuse order-one-hundred-thirteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirteen, orderOneHundredThirteen, or
 * clientOneHundredThirteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirteen, so a one-hundred-thirteen intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirteenReason(
  oneHundredThirteen?: unknown,
  orderOneHundredThirteen?: unknown,
  clientOneHundredThirteen?: unknown,
): string | null {
  if (present(oneHundredThirteen)) {
    return "Order one-hundred-thirteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirteen)) {
    return "Order one-hundred-thirteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirteen)) {
    return "Client one-hundred-thirteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
