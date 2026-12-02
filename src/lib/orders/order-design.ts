/** Refuse order-design flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present design, orderDesign, or
 * clientDesign is refused: placeLimitOrder / placeMarketOrder do not set an
 * order design, so a design intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderDesignReason(
  design?: unknown,
  orderDesign?: unknown,
  clientDesign?: unknown,
): string | null {
  if (present(design)) {
    return "Order design is not supported; the adapter would place a plain spot order";
  }
  if (present(orderDesign)) {
    return "Order design alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientDesign)) {
    return "Client design alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
