/** Refuse order-pain flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present pain, orderPain, or
 * clientPain is refused: placeLimitOrder / placeMarketOrder do not set an
 * order pain, so a pain intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPainReason(
  pain?: unknown,
  orderPain?: unknown,
  clientPain?: unknown,
): string | null {
  if (present(pain)) {
    return "Order pain is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPain)) {
    return "Order pain alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPain)) {
    return "Client pain alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
