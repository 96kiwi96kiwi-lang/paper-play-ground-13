import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderBiasReason } from "@/lib/orders/order-bias";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank bias aliases pass", () => {
  expect(orderBiasReason()).toBeNull();
  expect(orderBiasReason(undefined, undefined, undefined)).toBeNull();
  expect(orderBiasReason(null, null, null)).toBeNull();
  expect(orderBiasReason(false, false, false)).toBeNull();
  expect(orderBiasReason("", "  ", "")).toBeNull();
});

test("a present bias alias is refused and does not halt", () => {
  expect(orderBiasReason("bullish")).toBe(
    "Order bias is not supported; the adapter would place a plain spot order",
  );
  expect(orderBiasReason(1)).toBe(
    "Order bias is not supported; the adapter would place a plain spot order",
  );
  expect(orderBiasReason(undefined, "neutral")).toBe(
    "Order bias alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderBiasReason(undefined, undefined, "custom")).toBe(
    "Client bias alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-bias floor", () => {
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
    ["bias", "Order bias is not supported; the adapter would place a plain spot order"],
    ["orderBias", "Order bias alias is not supported; the adapter would place a plain spot order"],
    ["clientBias", "Client bias alias is not supported; the adapter would place a plain spot order"],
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
