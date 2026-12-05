import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderLackReason } from "@/lib/orders/order-lack";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank lack aliases pass", () => {
  expect(orderLackReason()).toBeNull();
  expect(orderLackReason(undefined, undefined, undefined)).toBeNull();
  expect(orderLackReason(null, null, null)).toBeNull();
  expect(orderLackReason(false, false, false)).toBeNull();
  expect(orderLackReason("", "  ", "")).toBeNull();
});

test("a present lack alias is refused and does not halt", () => {
  expect(orderLackReason("high")).toBe(
    "Order lack is not supported; the adapter would place a plain spot order",
  );
  expect(orderLackReason(1)).toBe(
    "Order lack is not supported; the adapter would place a plain spot order",
  );
  expect(orderLackReason(undefined, "low")).toBe(
    "Order lack alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderLackReason(undefined, undefined, "custom")).toBe(
    "Client lack alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-lack floor", () => {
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
    ["lack", "Order lack is not supported; the adapter would place a plain spot order"],
    ["orderLack", "Order lack alias is not supported; the adapter would place a plain spot order"],
    ["clientLack", "Client lack alias is not supported; the adapter would place a plain spot order"],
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
