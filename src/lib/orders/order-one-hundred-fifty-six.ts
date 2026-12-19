/** Refuse order-one-hundred-fifty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftySix, orderOneHundredFiftySix, or
 * clientOneHundredFiftySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-six, so a one-hundred-fifty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftySixReason(
  oneHundredFiftySix?: unknown,
  orderOneHundredFiftySix?: unknown,
  clientOneHundredFiftySix?: unknown,
): string | null {
  if (present(oneHundredFiftySix)) {
    return "Order one-hundred-fifty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftySix)) {
    return "Order one-hundred-fifty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftySix)) {
    return "Client one-hundred-fifty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
