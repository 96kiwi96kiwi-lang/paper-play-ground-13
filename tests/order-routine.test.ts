import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderRoutineReason } from "@/lib/orders/order-routine";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank routine aliases pass", () => {
  expect(orderRoutineReason()).toBeNull();
  expect(orderRoutineReason(undefined, undefined, undefined)).toBeNull();
  expect(orderRoutineReason(null, null, null)).toBeNull();
  expect(orderRoutineReason(false, false, false)).toBeNull();
  expect(orderRoutineReason("", "  ", "")).toBeNull();
});

test("a present routine alias is refused and does not halt", () => {
  expect(orderRoutineReason("custom")).toBe(
    "Order routine is not supported; the adapter would place a plain spot order",
  );
  expect(orderRoutineReason(1)).toBe(
    "Order routine is not supported; the adapter would place a plain spot order",
  );
  expect(orderRoutineReason(undefined, "standard")).toBe(
    "Order routine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderRoutineReason(undefined, undefined, "daily")).toBe(
    "Client routine alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-routine floor", () => {
  const riskState: RiskState = {
    portfolioValue: 10_000,
    cash: 10_000,
    openPositionsCount: 0,
    dailyPnlPct: 0,
    drawdownPct: 0,
    losingStreak: 0,
    cooldownUntil: null,
    haltReason: null,
  };

  it.each([
    ["routine", "Order routine is not supported; the adapter would place a plain spot order"],
    ["orderRoutine", "Order routine alias is not supported; the adapter would place a plain spot order"],
    ["clientRoutine", "Client routine alias is not supported; the adapter would place a plain spot order"],
  ] as const)("refuses a present %s before the adapter", async (field, reason) => {
    const placeMarketOrder = vi.fn();
    const placeLimitOrder = vi.fn();
    const adapter = {
      name: "paper",
      placeMarketOrder,
      placeLimitOrder,
    } as unknown as ExchangeAdapter;
    const manager = new OrderManager(adapter);

    const result = await manager.submit(
      {
        symbol: "BTC/USDT",
        side: "buy",
        amount: 0.01,
        type: "market",
        [field]: "custom",
      },
      riskState,
    );

    expect(result.ok).toBe(false);
    expect(result.reason).toBe(reason);
    expect(placeMarketOrder).not.toHaveBeenCalled();
    expect(placeLimitOrder).not.toHaveBeenCalled();
    expect(manager.seenOrders()).toEqual([]);
    expect(riskState.haltReason).toBeNull();
  });
});
