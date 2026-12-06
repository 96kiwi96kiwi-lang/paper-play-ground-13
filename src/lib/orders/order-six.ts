/** Refuse order-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present six, orderSix, or
 * clientSix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order six, so a six intent would be ignored and the order would rest or
 * fill as a plain spot order. Six is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSixReason(
  six?: unknown,
  orderSix?: unknown,
  clientSix?: unknown,
): string | null {
  if (present(six)) {
    return "Order six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSix)) {
    return "Order six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSix)) {
    return "Client six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
