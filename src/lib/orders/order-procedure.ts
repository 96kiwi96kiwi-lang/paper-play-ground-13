/** Refuse order-procedure flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present procedure, orderProcedure, or
 * clientProcedure is refused: placeLimitOrder / placeMarketOrder do not set an
 * order procedure, so a procedure intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderProcedureReason(
  procedure?: unknown,
  orderProcedure?: unknown,
  clientProcedure?: unknown,
): string | null {
  if (present(procedure)) {
    return "Order procedure is not supported; the adapter would place a plain spot order";
  }
  if (present(orderProcedure)) {
    return "Order procedure alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientProcedure)) {
    return "Client procedure alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
