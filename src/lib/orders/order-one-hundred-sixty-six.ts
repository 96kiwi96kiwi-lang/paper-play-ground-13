/** Refuse order-one-hundred-sixty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixtySix, orderOneHundredSixtySix, or
 * clientOneHundredSixtySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixty-six, so a one-hundred-sixty-six intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixtySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixtySixReason(
  oneHundredSixtySix?: unknown,
  orderOneHundredSixtySix?: unknown,
  clientOneHundredSixtySix?: unknown,
): string | null {
  if (present(oneHundredSixtySix)) {
    return "Order one-hundred-sixty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixtySix)) {
    return "Order one-hundred-sixty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixtySix)) {
    return "Client one-hundred-sixty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
