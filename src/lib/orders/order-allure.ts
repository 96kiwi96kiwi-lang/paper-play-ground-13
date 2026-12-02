/** Refuse order-allure flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present allure, orderAllure, or
 * clientAllure is refused: placeLimitOrder / placeMarketOrder do not set an
 * order allure, so an allure intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderAllureReason(
  allure?: unknown,
  orderAllure?: unknown,
  clientAllure?: unknown,
): string | null {
  if (present(allure)) {
    return "Order allure is not supported; the adapter would place a plain spot order";
  }
  if (present(orderAllure)) {
    return "Order allure alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientAllure)) {
    return "Client allure alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
