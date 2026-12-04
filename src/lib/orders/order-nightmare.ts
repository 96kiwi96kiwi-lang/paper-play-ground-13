/** Refuse order-nightmare flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present nightmare, orderNightmare, or
 * clientNightmare is refused: placeLimitOrder / placeMarketOrder do not set an
 * order nightmare, so a nightmare intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNightmareReason(
  nightmare?: unknown,
  orderNightmare?: unknown,
  clientNightmare?: unknown,
): string | null {
  if (present(nightmare)) {
    return "Order nightmare is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNightmare)) {
    return "Order nightmare alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNightmare)) {
    return "Client nightmare alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
