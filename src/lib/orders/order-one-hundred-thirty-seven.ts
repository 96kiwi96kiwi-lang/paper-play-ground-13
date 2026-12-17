/** Refuse order-one-hundred-thirty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredThirtySeven, orderOneHundredThirtySeven, or
 * clientOneHundredThirtySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-thirty-seven, so a one-hundred-thirty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredThirtySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredThirtySevenReason(
  oneHundredThirtySeven?: unknown,
  orderOneHundredThirtySeven?: unknown,
  clientOneHundredThirtySeven?: unknown,
): string | null {
  if (present(oneHundredThirtySeven)) {
    return "Order one-hundred-thirty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredThirtySeven)) {
    return "Order one-hundred-thirty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredThirtySeven)) {
    return "Client one-hundred-thirty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
