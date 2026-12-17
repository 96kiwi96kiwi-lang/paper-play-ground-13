/** Refuse order-one-hundred-thirty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtySix, orderOneHundredThirtySix, or
 * clientOneHundredThirtySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-six, so a one-hundred-thirty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtySixReason(
  oneHundredThirtySix?: unknown,
  orderOneHundredThirtySix?: unknown,
  clientOneHundredThirtySix?: unknown,
): string | null {
  if (present(oneHundredThirtySix)) {
    return "Order one-hundred-thirty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtySix)) {
    return "Order one-hundred-thirty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtySix)) {
    return "Client one-hundred-thirty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
