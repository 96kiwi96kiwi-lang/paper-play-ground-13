/** Refuse order-fifty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present fiftySeven, orderFiftySeven, or
 * clientFiftySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order fifty-seven, so a fifty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. Fifty-seven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderFiftySevenReason(
  fiftySeven?: unknown,
  orderFiftySeven?: unknown,
  clientFiftySeven?: unknown,
): string | null {
  if (present(fiftySeven)) {
    return "Order fifty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderFiftySeven)) {
    return "Order fifty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientFiftySeven)) {
    return "Client fifty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
