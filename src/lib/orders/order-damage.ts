/** Refuse order-damage flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present damage, orderDamage, or
 * clientDamage is refused: placeLimitOrder / placeMarketOrder do not set an
 * order damage, so a damage intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderDamageReason(
  damage?: unknown,
  orderDamage?: unknown,
  clientDamage?: unknown,
): string | null {
  if (present(damage)) {
    return "Order damage is not supported; the adapter would place a plain spot order";
  }
  if (present(orderDamage)) {
    return "Order damage alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientDamage)) {
    return "Client damage alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
