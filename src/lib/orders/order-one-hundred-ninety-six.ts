/** Refuse order-one-hundred-ninety-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetySix, orderOneHundredNinetySix, or
 * clientOneHundredNinetySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-six, so a one-hundred-ninety-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetySixReason(
  oneHundredNinetySix?: unknown,
  orderOneHundredNinetySix?: unknown,
  clientOneHundredNinetySix?: unknown,
): string | null {
  if (present(oneHundredNinetySix)) {
    return "Order one-hundred-ninety-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetySix)) {
    return "Order one-hundred-ninety-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetySix)) {
    return "Client one-hundred-ninety-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
