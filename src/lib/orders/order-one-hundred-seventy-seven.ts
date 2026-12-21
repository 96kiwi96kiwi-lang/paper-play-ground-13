/** Refuse order-one-hundred-seventy-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredSeventySeven, orderOneHundredSeventySeven, or
 * clientOneHundredSeventySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-seventy-seven, so a one-hundred-seventy-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredSeventySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredSeventySevenReason(
  oneHundredSeventySeven?: unknown,
  orderOneHundredSeventySeven?: unknown,
  clientOneHundredSeventySeven?: unknown,
): string | null {
  if (present(oneHundredSeventySeven)) {
    return "Order one-hundred-seventy-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredSeventySeven)) {
    return "Order one-hundred-seventy-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredSeventySeven)) {
    return "Client one-hundred-seventy-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
