/** Refuse order-one-hundred-eighty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredEightySeven, orderOneHundredEightySeven, or
 * clientOneHundredEightySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-eighty-seven, so a one-hundred-eighty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredEightySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredEightySevenReason(
  oneHundredEightySeven?: unknown,
  orderOneHundredEightySeven?: unknown,
  clientOneHundredEightySeven?: unknown,
): string | null {
  if (present(oneHundredEightySeven)) {
    return "Order one-hundred-eighty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredEightySeven)) {
    return "Order one-hundred-eighty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredEightySeven)) {
    return "Client one-hundred-eighty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
