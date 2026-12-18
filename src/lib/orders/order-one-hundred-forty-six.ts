/** Refuse order-one-hundred-forty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFortySix, orderOneHundredFortySix, or
 * clientOneHundredFortySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty-six, so a one-hundred-forty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFortySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortySixReason(
  oneHundredFortySix?: unknown,
  orderOneHundredFortySix?: unknown,
  clientOneHundredFortySix?: unknown,
): string | null {
  if (present(oneHundredFortySix)) {
    return "Order one-hundred-forty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFortySix)) {
    return "Order one-hundred-forty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFortySix)) {
    return "Client one-hundred-forty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
