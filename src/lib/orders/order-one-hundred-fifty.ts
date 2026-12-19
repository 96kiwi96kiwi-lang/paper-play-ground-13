/** Refuse order-one-hundred-fifty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFifty, orderOneHundredFifty, or
 * clientOneHundredFifty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty, so a one-hundred-fifty intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFifty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftyReason(
  oneHundredFifty?: unknown,
  orderOneHundredFifty?: unknown,
  clientOneHundredFifty?: unknown,
): string | null {
  if (present(oneHundredFifty)) {
    return "Order one-hundred-fifty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFifty)) {
    return "Order one-hundred-fifty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFifty)) {
    return "Client one-hundred-fifty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
