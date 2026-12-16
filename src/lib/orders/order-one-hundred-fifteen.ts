/** Refuse order-one-hundred-fifteen flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFifteen, orderOneHundredFifteen, or
 * clientOneHundredFifteen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifteen, so a one-hundred-fifteen intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFifteen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFifteenReason(
  oneHundredFifteen?: unknown,
  orderOneHundredFifteen?: unknown,
  clientOneHundredFifteen?: unknown,
): string | null {
  if (present(oneHundredFifteen)) {
    return "Order one-hundred-fifteen is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFifteen)) {
    return "Order one-hundred-fifteen alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFifteen)) {
    return "Client one-hundred-fifteen alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
