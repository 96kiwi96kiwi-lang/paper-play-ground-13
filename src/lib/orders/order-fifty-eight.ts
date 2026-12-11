/** Refuse order-fifty-eight flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftyEight, orderFiftyEight, or
 * clientFiftyEight is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-eight, so a fifty-eight intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-eight is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftyEightReason(
  fiftyEight?: unknown,
  orderFiftyEight?: unknown,
  clientFiftyEight?: unknown,
): string | null {
  if (present(fiftyEight)) {
    return "Order fifty-eight is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftyEight)) {
    return "Order fifty-eight alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftyEight)) {
    return "Client fifty-eight alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
