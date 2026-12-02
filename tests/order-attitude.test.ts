import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAttitudeReason } from "@/lib/orders/order-attitude";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank attitude aliases pass", () => {
  expect(orderAttitudeReason()).toBeNull();
  expect(orderAttitudeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAttitudeReason(null, null, null)).toBeNull();
  expect(orderAttitudeReason(false, false, false)).toBeNull();
  expect(orderAttitudeReason("", "  ", "")).toBeNull();
});

test("a present attitude alias is refused and does not halt", () => {
  expect(orderAttitudeReason("bullish")).toBe(
    "Order attitude is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttitudeReason(1)).toBe(
    "Order attitude is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttitudeReason(undefined, "neutral")).toBe(
    "Order attitude alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttitudeReason(undefined, undefined, "custom")).toBe(
    "Client attitude alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-attitude floor", () => {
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
    ["attitude", "Order attitude is not supported; the adapter would place a plain spot order"],
    ["orderAttitude", "Order attitude alias is not supported; the adapter would place a plain spot order"],
    ["clientAttitude", "Client attitude alias is not supported; the adapter would place a plain spot order"],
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
