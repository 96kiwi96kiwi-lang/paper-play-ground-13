import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderThirteenReason } from "@/lib/orders/order-thirteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank thirteen aliases pass", () => {
  expect(orderThirteenReason()).toBeNull();
  expect(orderThirteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderThirteenReason(null, null, null)).toBeNull();
  expect(orderThirteenReason(false, false, false)).toBeNull();
  expect(orderThirteenReason("", "  ", "")).toBeNull();
});

test("a present thirteen alias is refused and does not halt", () => {
  expect(orderThirteenReason("high")).toBe(
    "Order thirteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirteenReason(13)).toBe(
    "Order thirteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirteenReason(undefined, "low")).toBe(
    "Order thirteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderThirteenReason(undefined, undefined, "custom")).toBe(
    "Client thirteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-thirteen floor", () => {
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
    ["thirteen", "Order thirteen is not supported; the adapter would place a plain spot order"],
    ["orderThirteen", "Order thirteen alias is not supported; the adapter would place a plain spot order"],
    ["clientThirteen", "Client thirteen alias is not supported; the adapter would place a plain spot order"],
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
