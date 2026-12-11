/** Refuse order-fifty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftySix, orderFiftySix, or
 * clientFiftySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-six, so a fifty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-six is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftySixReason(
  fiftySix?: unknown,
  orderFiftySix?: unknown,
  clientFiftySix?: unknown,
): string | null {
  if (present(fiftySix)) {
    return "Order fifty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftySix)) {
    return "Order fifty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftySix)) {
    return "Client fifty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
