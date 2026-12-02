/** Refuse order-appeal flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present appeal, orderAppeal, or
 * clientAppeal is refused: placeLimitOrder / placeMarketOrder do not set an
 * order appeal, so an appeal intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderAppealReason(
  appeal?: unknown,
  orderAppeal?: unknown,
  clientAppeal?: unknown,
): string | null {
  if (present(appeal)) {
    return "Order appeal is not supported; the adapter would place a plain spot order";
  }
  if (present(orderAppeal)) {
    return "Order appeal alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientAppeal)) {
    return "Client appeal alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
