/** Refuse order-eighty-seven flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightySeven, orderEightySeven, or
 * clientEightySeven is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightySeven, so an eightySeven intent would be ignored and the order would rest or
 * fill as a plain spot order. EightySeven is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightySevenReason(
  eightySeven?: unknown,
  orderEightySeven?: unknown,
  clientEightySeven?: unknown,
): string | null {
  if (present(eightySeven)) {
    return "Order eighty-seven is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightySeven)) {
    return "Order eighty-seven alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightySeven)) {
    return "Client eighty-seven alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
