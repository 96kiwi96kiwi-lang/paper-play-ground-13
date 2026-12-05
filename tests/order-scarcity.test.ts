import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderScarcityReason } from "@/lib/orders/order-scarcity";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank scarcity aliases pass", () => {
  expect(orderScarcityReason()).toBeNull();
  expect(orderScarcityReason(undefined, undefined, undefined)).toBeNull();
  expect(orderScarcityReason(null, null, null)).toBeNull();
  expect(orderScarcityReason(false, false, false)).toBeNull();
  expect(orderScarcityReason("", "  ", "")).toBeNull();
});

test("a present scarcity alias is refused and does not halt", () => {
  expect(orderScarcityReason("high")).toBe(
    "Order scarcity is not supported; the adapter would place a plain spot order",
  );
  expect(orderScarcityReason(1)).toBe(
    "Order scarcity is not supported; the adapter would place a plain spot order",
  );
  expect(orderScarcityReason(undefined, "low")).toBe(
    "Order scarcity alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderScarcityReason(undefined, undefined, "custom")).toBe(
    "Client scarcity alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-scarcity floor", () => {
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
    ["scarcity", "Order scarcity is not supported; the adapter would place a plain spot order"],
    ["orderScarcity", "Order scarcity alias is not supported; the adapter would place a plain spot order"],
    ["clientScarcity", "Client scarcity alias is not supported; the adapter would place a plain spot order"],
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
