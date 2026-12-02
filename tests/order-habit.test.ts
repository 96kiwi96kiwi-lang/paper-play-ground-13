import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderHabitReason } from "@/lib/orders/order-habit";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank habit aliases pass", () => {
  expect(orderHabitReason()).toBeNull();
  expect(orderHabitReason(undefined, undefined, undefined)).toBeNull();
  expect(orderHabitReason(null, null, null)).toBeNull();
  expect(orderHabitReason(false, false, false)).toBeNull();
  expect(orderHabitReason("", "  ", "")).toBeNull();
});

test("a present habit alias is refused and does not halt", () => {
  expect(orderHabitReason("daily")).toBe(
    "Order habit is not supported; the adapter would place a plain spot order",
  );
  expect(orderHabitReason(1)).toBe(
    "Order habit is not supported; the adapter would place a plain spot order",
  );
  expect(orderHabitReason(undefined, "standard")).toBe(
    "Order habit alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderHabitReason(undefined, undefined, "custom")).toBe(
    "Client habit alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-habit floor", () => {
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
    ["habit", "Order habit is not supported; the adapter would place a plain spot order"],
    ["orderHabit", "Order habit alias is not supported; the adapter would place a plain spot order"],
    ["clientHabit", "Client habit alias is not supported; the adapter would place a plain spot order"],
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
