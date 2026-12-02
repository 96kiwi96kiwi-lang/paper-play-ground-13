/** Refuse order-prejudice flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present prejudice, orderPrejudice, or
 * clientPrejudice is refused: placeLimitOrder / placeMarketOrder do not set an
 * order prejudice, so a prejudice intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPrejudiceReason(
  prejudice?: unknown,
  orderPrejudice?: unknown,
  clientPrejudice?: unknown,
): string | null {
  if (present(prejudice)) {
    return "Order prejudice is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPrejudice)) {
    return "Order prejudice alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPrejudice)) {
    return "Client prejudice alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
