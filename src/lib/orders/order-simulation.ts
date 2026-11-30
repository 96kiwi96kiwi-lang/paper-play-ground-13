/** Refuse order-simulation flags the spot adapters do not set. Not a halt. */

/**
 * Omitted, null, false, and blank pass. A present simulation, orderSimulation, or
 * clientSimulation is refused: placeLimitOrder / placeMarketOrder do not set an
 * order simulation, so a simulation intent would be ignored and the order would rest or
 * fill as a plain spot order. Zero is present and is refused. This is a
 * metadata floor, not a halt, and does not flatten positions.
 */
function present(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "string" && value.trim() === "") return false;
  return true;
}

export function orderSimulationReason(
  simulation?: unknown,
  orderSimulation?: unknown,
  clientSimulation?: unknown,
): string | null {
  if (present(simulation)) {
    return "Order simulation is not supported; the adapter would place a plain spot order";
  }
  if (present(orderSimulation)) {
    return "Order simulation alias is not supported; the adapter would place a plain spot order";
  }
  if (present(clientSimulation)) {
    return "Client simulation alias is not supported; the adapter would place a plain spot order";
  }
  return null;
}
