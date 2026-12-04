/** Refuse order-panic flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present panic, orderPanic, or
 * clientPanic is refused: placeLimitOrder / placeMarketOrder do not set an
 * order panic, so a panic intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPanicReason(
  panic?: unknown,
  orderPanic?: unknown,
  clientPanic?: unknown,
): string | null {
  if (present(panic)) {
    return "Order panic is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPanic)) {
    return "Order panic alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPanic)) {
    return "Client panic alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
