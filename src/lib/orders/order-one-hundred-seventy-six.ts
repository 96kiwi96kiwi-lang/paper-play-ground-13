/** Refuse order-one-hundred-seventy-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventySix, orderOneHundredSeventySix, or
 * clientOneHundredSeventySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-six, so a one-hundred-seventy-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventySixReason(
  oneHundredSeventySix?: unknown,
  orderOneHundredSeventySix?: unknown,
  clientOneHundredSeventySix?: unknown,
): string | null {
  if (present(oneHundredSeventySix)) {
    return "Order one-hundred-seventy-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventySix)) {
    return "Order one-hundred-seventy-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventySix)) {
    return "Client one-hundred-seventy-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
