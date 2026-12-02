import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderSentimentReason } from "@/lib/orders/order-sentiment";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank sentiment aliases pass", () => {
  expect(orderSentimentReason()).toBeNull();
  expect(orderSentimentReason(undefined, undefined, undefined)).toBeNull();
  expect(orderSentimentReason(null, null, null)).toBeNull();
  expect(orderSentimentReason(false, false, false)).toBeNull();
  expect(orderSentimentReason("", "  ", "")).toBeNull();
});

test("a present sentiment alias is refused and does not halt", () => {
  expect(orderSentimentReason("positive")).toBe(
    "Order sentiment is not supported; the adapter would place a plain spot order",
  );
  expect(orderSentimentReason(1)).toBe(
    "Order sentiment is not supported; the adapter would place a plain spot order",
  );
  expect(orderSentimentReason(undefined, "neutral")).toBe(
    "Order sentiment alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderSentimentReason(undefined, undefined, "custom")).toBe(
    "Client sentiment alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-sentiment floor", () => {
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
    ["sentiment", "Order sentiment is not supported; the adapter would place a plain spot order"],
    ["orderSentiment", "Order sentiment alias is not supported; the adapter would place a plain spot order"],
    ["clientSentiment", "Client sentiment alias is not supported; the adapter would place a plain spot order"],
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
