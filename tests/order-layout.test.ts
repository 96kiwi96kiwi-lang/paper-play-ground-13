import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderLayoutReason } from "@/lib/orders/order-layout";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank layout aliases pass", () => {
  expect(orderLayoutReason()).toBeNull();
  expect(orderLayoutReason(undefined, undefined, undefined)).toBeNull();
  expect(orderLayoutReason(null, null, null)).toBeNull();
  expect(orderLayoutReason(false, false, false)).toBeNull();
  expect(orderLayoutReason("", "  ", "")).toBeNull();
});

test("a present layout alias is refused and does not halt", () => {
  expect(orderLayoutReason("grid")).toBe(
    "Order layout is not supported; the adapter would place a plain spot order",
  );
  expect(orderLayoutReason(1)).toBe(
    "Order layout is not supported; the adapter would place a plain spot order",
  );
  expect(orderLayoutReason(undefined, "stacked")).toBe(
    "Order layout alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderLayoutReason(undefined, undefined, "custom")).toBe(
    "Client layout alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-layout floor", () => {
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
    ["layout", "Order layout is not supported; the adapter would place a plain spot order"],
    ["orderLayout", "Order layout alias is not supported; the adapter would place a plain spot order"],
    ["clientLayout", "Client layout alias is not supported; the adapter would place a plain spot order"],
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
        [field]: "grid",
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
