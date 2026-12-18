/** Refuse order-one-hundred-forty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFortySeven, orderOneHundredFortySeven, or
 * clientOneHundredFortySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-forty-seven, so a one-hundred-forty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFortySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFortySevenReason(
  oneHundredFortySeven?: unknown,
  orderOneHundredFortySeven?: unknown,
  clientOneHundredFortySeven?: unknown,
): string | null {
  if (present(oneHundredFortySeven)) {
    return "Order one-hundred-forty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFortySeven)) {
    return "Order one-hundred-forty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFortySeven)) {
    return "Client one-hundred-forty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
