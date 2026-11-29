/** Refuse order-habit flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present habit, orderHabit, or
 * clientHabit is refused: placeLimitOrder / placeMarketOrder do not set an
 * order habit, so a habit intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderHabitReason(
  habit?: unknown,
  orderHabit?: unknown,
  clientHabit?: unknown,
): string | null {
  if (present(habit)) {
    return "Order habit is not supported; the adapter would place a plain spot order";
  }
  if (present(orderHabit)) {
    return "Order habit alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientHabit)) {
    return "Client habit alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
