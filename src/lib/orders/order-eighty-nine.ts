/** Refuse order-eighty-nine flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightyNine, orderEightyNine, or
 * clientEightyNine is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightyNine, so an eightyNine intent would be ignored and the order would rest or
 * fill as a plain spot order. EightyNine is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightyNineReason(
  eightyNine?: unknown,
  orderEightyNine?: unknown,
  clientEightyNine?: unknown,
): string | null {
  if (present(eightyNine)) {
    return "Order eighty-nine is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightyNine)) {
    return "Order eighty-nine alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightyNine)) {
    return "Client eighty-nine alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
