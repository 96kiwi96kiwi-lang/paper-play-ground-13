/** Refuse order-injury flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present injury, orderInjury, or
 * clientInjury is refused: placeLimitOrder / placeMarketOrder do not set an
 * order injury, so an injury intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderInjuryReason(
  injury?: unknown,
  orderInjury?: unknown,
  clientInjury?: unknown,
): string | null {
  if (present(injury)) {
    return "Order injury is not supported; the adapter would place a plain spot order";
  }
  if (present(orderInjury)) {
    return "Order injury alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientInjury)) {
    return "Client injury alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
