import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderDrillReason } from "@/lib/orders/order-drill";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank drill aliases pass", () => {
  expect(orderDrillReason()).toBeNull();
  expect(orderDrillReason(undefined, undefined, undefined)).toBeNull();
  expect(orderDrillReason(null, null, null)).toBeNull();
  expect(orderDrillReason(false, false, false)).toBeNull();
  expect(orderDrillReason("", "  ", "")).toBeNull();
});

test("a present drill alias is refused and does not halt", () => {
  expect(orderDrillReason("daily")).toBe(
    "Order drill is not supported; the adapter would place a plain spot order",
  );
  expect(orderDrillReason(1)).toBe(
    "Order drill is not supported; the adapter would place a plain spot order",
  );
  expect(orderDrillReason(undefined, "standard")).toBe(
    "Order drill alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderDrillReason(undefined, undefined, "custom")).toBe(
    "Client drill alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-drill floor", () => {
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
    ["drill", "Order drill is not supported; the adapter would place a plain spot order"],
    ["orderDrill", "Order drill alias is not supported; the adapter would place a plain spot order"],
    ["clientDrill", "Client drill alias is not supported; the adapter would place a plain spot order"],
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
