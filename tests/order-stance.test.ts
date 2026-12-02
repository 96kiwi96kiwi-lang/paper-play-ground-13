import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderStanceReason } from "@/lib/orders/order-stance";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank stance aliases pass", () => {
  expect(orderStanceReason()).toBeNull();
  expect(orderStanceReason(undefined, undefined, undefined)).toBeNull();
  expect(orderStanceReason(null, null, null)).toBeNull();
  expect(orderStanceReason(false, false, false)).toBeNull();
  expect(orderStanceReason("", "  ", "")).toBeNull();
});

test("a present stance alias is refused and does not halt", () => {
  expect(orderStanceReason("bullish")).toBe(
    "Order stance is not supported; the adapter would place a plain spot order",
  );
  expect(orderStanceReason(1)).toBe(
    "Order stance is not supported; the adapter would place a plain spot order",
  );
  expect(orderStanceReason(undefined, "neutral")).toBe(
    "Order stance alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderStanceReason(undefined, undefined, "custom")).toBe(
    "Client stance alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-stance floor", () => {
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
    ["stance", "Order stance is not supported; the adapter would place a plain spot order"],
    ["orderStance", "Order stance alias is not supported; the adapter would place a plain spot order"],
    ["clientStance", "Client stance alias is not supported; the adapter would place a plain spot order"],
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
