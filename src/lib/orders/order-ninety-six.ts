/** Refuse order-ninety-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present ninetySix, orderNinetySix, or
 * clientNinetySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order ninety-six, so a ninety-six intent would be ignored and the order would rest or
 * fill as a plain spot order. NinetySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderNinetySixReason(
  ninetySix?: unknown,
  orderNinetySix?: unknown,
  clientNinetySix?: unknown,
): string | null {
  if (present(ninetySix)) {
    return "Order ninety-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderNinetySix)) {
    return "Order ninety-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientNinetySix)) {
    return "Client ninety-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
