/** Refuse order-one-hundred-fifty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredFiftySeven, orderOneHundredFiftySeven, or
 * clientOneHundredFiftySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-fifty-seven, so a one-hundred-fifty-seven intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredFiftySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredFiftySevenReason(
  oneHundredFiftySeven?: unknown,
  orderOneHundredFiftySeven?: unknown,
  clientOneHundredFiftySeven?: unknown,
): string | null {
  if (present(oneHundredFiftySeven)) {
    return "Order one-hundred-fifty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredFiftySeven)) {
    return "Order one-hundred-fifty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredFiftySeven)) {
    return "Client one-hundred-fifty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
