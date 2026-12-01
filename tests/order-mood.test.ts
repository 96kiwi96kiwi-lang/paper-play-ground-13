import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderMoodReason } from "@/lib/orders/order-mood";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank mood aliases pass", () => {
  expect(orderMoodReason()).toBeNull();
  expect(orderMoodReason(undefined, undefined, undefined)).toBeNull();
  expect(orderMoodReason(null, null, null)).toBeNull();
  expect(orderMoodReason(false, false, false)).toBeNull();
  expect(orderMoodReason("", "  ", "")).toBeNull();
});

test("a present mood alias is refused and does not halt", () => {
  expect(orderMoodReason("bullish")).toBe(
    "Order mood is not supported; the adapter would place a plain spot order",
  );
  expect(orderMoodReason(1)).toBe(
    "Order mood is not supported; the adapter would place a plain spot order",
  );
  expect(orderMoodReason(undefined, "standard")).toBe(
    "Order mood alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderMoodReason(undefined, undefined, "custom")).toBe(
    "Client mood alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-mood floor", () => {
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
    ["mood", "Order mood is not supported; the adapter would place a plain spot order"],
    ["orderMood", "Order mood alias is not supported; the adapter would place a plain spot order"],
    ["clientMood", "Client mood alias is not supported; the adapter would place a plain spot order"],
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
