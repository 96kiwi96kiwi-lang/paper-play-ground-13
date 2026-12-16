/** Refuse order-one-hundred-nineteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNineteen, orderOneHundredNineteen, or
 * clientOneHundredNineteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-nineteen, so a one-hundred-nineteen intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNineteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNineteenReason(
  oneHundredNineteen?: unknown,
  orderOneHundredNineteen?: unknown,
  clientOneHundredNineteen?: unknown,
): string | null {
  if (present(oneHundredNineteen)) {
    return "Order one-hundred-nineteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNineteen)) {
    return "Order one-hundred-nineteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNineteen)) {
    return "Client one-hundred-nineteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
