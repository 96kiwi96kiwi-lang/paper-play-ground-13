/** Refuse order-eighty-six flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present eightySix, orderEightySix, or
 * clientEightySix is refused: placeLimitOrder / placeMarketOrder do not set an
 * order eightySix, so an eightySix intent would be ignored and the order would rest or
 * fill as a plain spot order. EightySix is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderEightySixReason(
  eightySix?: unknown,
  orderEightySix?: unknown,
  clientEightySix?: unknown,
): string | null {
  if (present(eightySix)) {
    return "Order eighty-six is not supported; the adapter would place a plain spot order";
  }
  if (present(orderEightySix)) {
    return "Order eighty-six alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientEightySix)) {
    return "Client eighty-six alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
