/** Refuse order-deficit flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present deficit, orderDeficit, or
 * clientDeficit is refused: placeLimitOrder / placeMarketOrder do not set an
 * order deficit, so a deficit intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderDeficitReason(
  deficit?: unknown,
  orderDeficit?: unknown,
  clientDeficit?: unknown,
): string | null {
  if (present(deficit)) {
    return "Order deficit is not supported; the adapter would place a plain spot order";
  }
  if (present(orderDeficit)) {
    return "Order deficit alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientDeficit)) {
    return "Client deficit alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
