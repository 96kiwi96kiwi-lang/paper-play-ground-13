import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderMethodReason } from "@/lib/orders/order-method";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank method aliases pass", () => {
  expect(orderMethodReason()).toBeNull();
  expect(orderMethodReason(undefined, undefined, undefined)).toBeNull();
  expect(orderMethodReason(null, null, null)).toBeNull();
  expect(orderMethodReason(false, false, false)).toBeNull();
  expect(orderMethodReason("", "  ", "")).toBeNull();
});

test("a present method alias is refused and does not halt", () => {
  expect(orderMethodReason("post-only")).toBe(
    "Order method is not supported; the adapter would place a plain spot order",
  );
  expect(orderMethodReason(1)).toBe(
    "Order method is not supported; the adapter would place a plain spot order",
  );
  expect(orderMethodReason(undefined, "reduce-only")).toBe(
    "Order method alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderMethodReason(undefined, undefined, "custom")).toBe(
    "Client method alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-method floor", () => {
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
    ["method", "Order method is not supported; the adapter would place a plain spot order"],
    ["orderMethod", "Order method alias is not supported; the adapter would place a plain spot order"],
    ["clientMethod", "Client method alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "post-only",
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
