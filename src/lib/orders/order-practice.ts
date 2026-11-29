/** Refuse order-practice flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present practice, orderPractice, or
 * clientPractice is refused: placeLimitOrder / placeMarketOrder do not set an
 * order practice, so a practice intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderPracticeReason(
  practice?: unknown,
  orderPractice?: unknown,
  clientPractice?: unknown,
): string | null {
  if (present(practice)) {
    return "Order practice is not supported; the adapter would place a plain spot order";
  }
  if (present(orderPractice)) {
    return "Order practice alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientPractice)) {
    return "Client practice alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
