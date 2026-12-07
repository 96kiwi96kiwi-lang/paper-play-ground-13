/** Refuse order-ten flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ten, orderTen, or
 * clientTen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ten, so a ten intent would be ignored and the order would rest or
 * fill as a plain spot order. Ten is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTenReason(
  ten?: unknown,
  orderTen?: unknown,
  clientTen?: unknown,
): string | null {
  if (present(ten)) {
    return "Order ten is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTen)) {
    return "Order ten alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTen)) {
    return "Client ten alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
