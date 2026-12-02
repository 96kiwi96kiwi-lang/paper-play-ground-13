import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderArchitectureReason } from "@/lib/orders/order-architecture";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank architecture aliases pass", () => {
  expect(orderArchitectureReason()).toBeNull();
  expect(orderArchitectureReason(undefined, undefined, undefined)).toBeNull();
  expect(orderArchitectureReason(null, null, null)).toBeNull();
  expect(orderArchitectureReason(false, false, false)).toBeNull();
  expect(orderArchitectureReason("", "  ", "")).toBeNull();
});

test("a present architecture alias is refused and does not halt", () => {
  expect(orderArchitectureReason("layered")).toBe(
    "Order architecture is not supported; the adapter would place a plain spot order",
  );
  expect(orderArchitectureReason(1)).toBe(
    "Order architecture is not supported; the adapter would place a plain spot order",
  );
  expect(orderArchitectureReason(undefined, "modular")).toBe(
    "Order architecture alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderArchitectureReason(undefined, undefined, "custom")).toBe(
    "Client architecture alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-architecture floor", () => {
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
    ["architecture", "Order architecture is not supported; the adapter would place a plain spot order"],
    ["orderArchitecture", "Order architecture alias is not supported; the adapter would place a plain spot order"],
    ["clientArchitecture", "Client architecture alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "layered",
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
