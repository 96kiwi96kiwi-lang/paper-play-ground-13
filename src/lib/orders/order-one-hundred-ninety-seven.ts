/** Refuse order-one-hundred-ninety-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredNinetySeven, orderOneHundredNinetySeven, or
 * clientOneHundredNinetySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ninety-seven, so a one-hundred-ninety-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredNinetySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredNinetySevenReason(
  oneHundredNinetySeven?: unknown,
  orderOneHundredNinetySeven?: unknown,
  clientOneHundredNinetySeven?: unknown,
): string | null {
  if (present(oneHundredNinetySeven)) {
    return "Order one-hundred-ninety-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredNinetySeven)) {
    return "Order one-hundred-ninety-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredNinetySeven)) {
    return "Client one-hundred-ninety-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
