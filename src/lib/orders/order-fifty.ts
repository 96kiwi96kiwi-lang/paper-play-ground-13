/** Refuse order-fifty flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fifty, orderFifty, or
 * clientFifty is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty, so a fifty intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftyReason(
  fifty?: unknown,
  orderFifty?: unknown,
  clientFifty?: unknown,
): string | null {
  if (present(fifty)) {
    return "Order fifty is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFifty)) {
    return "Order fifty alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFifty)) {
    return "Client fifty alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
