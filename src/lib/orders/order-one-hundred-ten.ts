/** Refuse order-one-hundred-ten flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present oneHundredTen, orderOneHundredTen, or
 * clientOneHundredTen is refused: placeLimitOrder / placeMarketOrder do not set an
 * order one-hundred-ten, so a one-hundred-ten intent would be ignored and the order would rest or
 * fill as a plain spot order. OneHundredTen is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderOneHundredTenReason(
  oneHundredTen?: unknown,
  orderOneHundredTen?: unknown,
  clientOneHundredTen?: unknown,
): string | null {
  if (present(oneHundredTen)) {
    return "Order one-hundred-ten is not supported; the adapter would place a plain spot order";
  }
  if (present(orderOneHundredTen)) {
    return "Order one-hundred-ten alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientOneHundredTen)) {
    return "Client one-hundred-ten alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
