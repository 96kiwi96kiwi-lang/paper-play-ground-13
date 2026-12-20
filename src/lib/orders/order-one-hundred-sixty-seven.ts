/** Refuse order-one-hundred-sixty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSixtySeven, orderOneHundredSixtySeven, or
 * clientOneHundredSixtySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-sixty-seven, so a one-hundred-sixty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSixtySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSixtySevenReason(
  oneHundredSixtySeven?: unknown,
  orderOneHundredSixtySeven?: unknown,
  clientOneHundredSixtySeven?: unknown,
): string | null {
  if (present(oneHundredSixtySeven)) {
    return "Order one-hundred-sixty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSixtySeven)) {
    return "Order one-hundred-sixty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSixtySeven)) {
    return "Client one-hundred-sixty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
