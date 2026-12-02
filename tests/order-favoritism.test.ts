import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFavoritismReason } from "@/lib/orders/order-favoritism";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank favoritism aliases pass", () => {
  expect(orderFavoritismReason()).toBeNull();
  expect(orderFavoritismReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFavoritismReason(null, null, null)).toBeNull();
  expect(orderFavoritismReason(false, false, false)).toBeNull();
  expect(orderFavoritismReason("", "  ", "")).toBeNull();
});

test("a present favoritism alias is refused and does not halt", () => {
  expect(orderFavoritismReason("hostile")).toBe(
    "Order favoritism is not supported; the adapter would place a plain spot order",
  );
  expect(orderFavoritismReason(1)).toBe(
    "Order favoritism is not supported; the adapter would place a plain spot order",
  );
  expect(orderFavoritismReason(undefined, "neutral")).toBe(
    "Order favoritism alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFavoritismReason(undefined, undefined, "custom")).toBe(
    "Client favoritism alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-favoritism floor", () => {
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
    ["favoritism", "Order favoritism is not supported; the adapter would place a plain spot order"],
    ["orderFavoritism", "Order favoritism alias is not supported; the adapter would place a plain spot order"],
    ["clientFavoritism", "Client favoritism alias is not supported; the adapter would place a plain spot order"],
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
