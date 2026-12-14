/** Refuse order-ninety-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetySeven, orderNinetySeven, or
 * clientNinetySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-seven, so a ninety-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetySevenReason(
  ninetySeven?: unknown,
  orderNinetySeven?: unknown,
  clientNinetySeven?: unknown,
): string | null {
  if (present(ninetySeven)) {
    return "Order ninety-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetySeven)) {
    return "Order ninety-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetySeven)) {
    return "Client ninety-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
