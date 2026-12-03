/** Refuse order-anxiety flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present anxiety, orderAnxiety, or
 * clientAnxiety is refused: placeLimitOrder / placeMarketOrder do not set an
 * order anxiety, so an anxiety intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderAnxietyReason(
  anxiety?: unknown,
  orderAnxiety?: unknown,
  clientAnxiety?: unknown,
): string | null {
  if (present(anxiety)) {
    return "Order anxiety is not supported; the adapter would place a plain spot order";
  }
  if (present(orderAnxiety)) {
    return "Order anxiety alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientAnxiety)) {
    return "Client anxiety alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
