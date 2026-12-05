import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderVoidReason } from "@/lib/orders/order-void";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank void aliases pass", () => {
  expect(orderVoidReason()).toBeNull();
  expect(orderVoidReason(undefined, undefined, undefined)).toBeNull();
  expect(orderVoidReason(null, null, null)).toBeNull();
  expect(orderVoidReason(false, false, false)).toBeNull();
  expect(orderVoidReason("", "  ", "")).toBeNull();
});

test("a present void alias is refused and does not halt", () => {
  expect(orderVoidReason("high")).toBe(
    "Order void is not supported; the adapter would place a plain spot order",
  );
  expect(orderVoidReason(1)).toBe(
    "Order void is not supported; the adapter would place a plain spot order",
  );
  expect(orderVoidReason(undefined, "low")).toBe(
    "Order void alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderVoidReason(undefined, undefined, "custom")).toBe(
    "Client void alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-void floor", () => {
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
    ["void", "Order void is not supported; the adapter would place a plain spot order"],
    ["orderVoid", "Order void alias is not supported; the adapter would place a plain spot order"],
    ["clientVoid", "Client void alias is not supported; the adapter would place a plain spot order"],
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
