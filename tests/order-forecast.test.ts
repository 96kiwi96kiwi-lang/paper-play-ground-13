import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderForecastReason } from "@/lib/orders/order-forecast";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank forecast aliases pass", () => {
  expect(orderForecastReason()).toBeNull();
  expect(orderForecastReason(undefined, undefined, undefined)).toBeNull();
  expect(orderForecastReason(null, null, null)).toBeNull();
  expect(orderForecastReason(false, false, false)).toBeNull();
  expect(orderForecastReason("", "  ", "")).toBeNull();
});

test("a present forecast alias is refused and does not halt", () => {
  expect(orderForecastReason("daily")).toBe(
    "Order forecast is not supported; the adapter would place a plain spot order",
  );
  expect(orderForecastReason(1)).toBe(
    "Order forecast is not supported; the adapter would place a plain spot order",
  );
  expect(orderForecastReason(undefined, "standard")).toBe(
    "Order forecast alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderForecastReason(undefined, undefined, "custom")).toBe(
    "Client forecast alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-forecast floor", () => {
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
    ["forecast", "Order forecast is not supported; the adapter would place a plain spot order"],
    ["orderForecast", "Order forecast alias is not supported; the adapter would place a plain spot order"],
    ["clientForecast", "Client forecast alias is not supported; the adapter would place a plain spot order"],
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
