/** Refuse order-hurt flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present hurt, orderHurt, or
 * clientHurt is refused: placeLimitOrder / placeMarketOrder do not set an
 * order hurt, so a hurt intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderHurtReason(
  hurt?: unknown,
  orderHurt?: unknown,
  clientHurt?: unknown,
): string | null {
  if (present(hurt)) {
    return "Order hurt is not supported; the adapter would place a plain spot order";
  }
  if (present(orderHurt)) {
    return "Order hurt alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientHurt)) {
    return "Client hurt alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
