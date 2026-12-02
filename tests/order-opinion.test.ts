import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOpinionReason } from "@/lib/orders/order-opinion";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank opinion aliases pass", () => {
  expect(orderOpinionReason()).toBeNull();
  expect(orderOpinionReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOpinionReason(null, null, null)).toBeNull();
  expect(orderOpinionReason(false, false, false)).toBeNull();
  expect(orderOpinionReason("", "  ", "")).toBeNull();
});

test("a present opinion alias is refused and does not halt", () => {
  expect(orderOpinionReason("bullish")).toBe(
    "Order opinion is not supported; the adapter would place a plain spot order",
  );
  expect(orderOpinionReason(1)).toBe(
    "Order opinion is not supported; the adapter would place a plain spot order",
  );
  expect(orderOpinionReason(undefined, "neutral")).toBe(
    "Order opinion alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOpinionReason(undefined, undefined, "custom")).toBe(
    "Client opinion alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-opinion floor", () => {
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
    ["opinion", "Order opinion is not supported; the adapter would place a plain spot order"],
    ["orderOpinion", "Order opinion alias is not supported; the adapter would place a plain spot order"],
    ["clientOpinion", "Client opinion alias is not supported; the adapter would place a plain spot order"],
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
