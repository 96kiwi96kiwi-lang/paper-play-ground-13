/** Refuse order-exercise flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present exercise, orderExercise, or
 * clientExercise is refused: placeLimitOrder / placeMarketOrder do not set an
 * order exercise, so an exercise intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderExerciseReason(
  exercise?: unknown,
  orderExercise?: unknown,
  clientExercise?: unknown,
): string | null {
  if (present(exercise)) {
    return "Order exercise is not supported; the adapter would place a plain spot order";
  }
  if (present(orderExercise)) {
    return "Order exercise alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientExercise)) {
    return "Client exercise alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
