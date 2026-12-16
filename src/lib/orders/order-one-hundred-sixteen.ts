/** Refuse order-one-hundred-sixteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixteen, orderOneHundredSixteen, or
 * clientOneHundredSixteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixteen, so a one-hundred-sixteen intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixteenReason(
  oneHundredSixteen?: unknown,
  orderOneHundredSixteen?: unknown,
  clientOneHundredSixteen?: unknown,
): string | null {
  if (present(oneHundredSixteen)) {
    return "Order one-hundred-sixteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixteen)) {
    return "Order one-hundred-sixteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixteen)) {
    return "Client one-hundred-sixteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
