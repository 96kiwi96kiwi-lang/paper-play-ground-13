/** Refuse order-trauma flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present trauma, orderTrauma, or
 * clientTrauma is refused: placeLimitOrder / placeMarketOrder do not set an
 * order trauma, so a trauma intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderTraumaReason(
  trauma?: unknown,
  orderTrauma?: unknown,
  clientTrauma?: unknown,
): string | null {
  if (present(trauma)) {
    return "Order trauma is not supported; the adapter would place a plain spot order";
  }
  if (present(orderTrauma)) {
    return "Order trauma alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientTrauma)) {
    return "Client trauma alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
