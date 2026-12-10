/** Refuse order-fifty-two flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftyTwo, orderFiftyTwo, or
 * clientFiftyTwo is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-two, so a fifty-two intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-two is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftyTwoReason(
  fiftyTwo?: unknown,
  orderFiftyTwo?: unknown,
  clientFiftyTwo?: unknown,
): string | null {
  if (present(fiftyTwo)) {
    return "Order fifty-two is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftyTwo)) {
    return "Order fifty-two alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftyTwo)) {
    return "Client fifty-two alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
