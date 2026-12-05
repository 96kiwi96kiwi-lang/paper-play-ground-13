import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderDearthReason } from "@/lib/orders/order-dearth";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank dearth aliases pass", () => {
  expect(orderDearthReason()).toBeNull();
  expect(orderDearthReason(undefined, undefined, undefined)).toBeNull();
  expect(orderDearthReason(null, null, null)).toBeNull();
  expect(orderDearthReason(false, false, false)).toBeNull();
  expect(orderDearthReason("", "  ", "")).toBeNull();
});

test("a present dearth alias is refused and does not halt", () => {
  expect(orderDearthReason("high")).toBe(
    "Order dearth is not supported; the adapter would place a plain spot order",
  );
  expect(orderDearthReason(1)).toBe(
    "Order dearth is not supported; the adapter would place a plain spot order",
  );
  expect(orderDearthReason(undefined, "low")).toBe(
    "Order dearth alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderDearthReason(undefined, undefined, "custom")).toBe(
    "Client dearth alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-dearth floor", () => {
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
    ["dearth", "Order dearth is not supported; the adapter would place a plain spot order"],
    ["orderDearth", "Order dearth alias is not supported; the adapter would place a plain spot order"],
    ["clientDearth", "Client dearth alias is not supported; the adapter would place a plain spot order"],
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
