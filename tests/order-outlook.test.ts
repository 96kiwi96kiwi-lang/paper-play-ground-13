import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOutlookReason } from "@/lib/orders/order-outlook";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank outlook aliases pass", () => {
  expect(orderOutlookReason()).toBeNull();
  expect(orderOutlookReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOutlookReason(null, null, null)).toBeNull();
  expect(orderOutlookReason(false, false, false)).toBeNull();
  expect(orderOutlookReason("", "  ", "")).toBeNull();
});

test("a present outlook alias is refused and does not halt", () => {
  expect(orderOutlookReason("forward")).toBe(
    "Order outlook is not supported; the adapter would place a plain spot order",
  );
  expect(orderOutlookReason(1)).toBe(
    "Order outlook is not supported; the adapter would place a plain spot order",
  );
  expect(orderOutlookReason(undefined, "standard")).toBe(
    "Order outlook alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOutlookReason(undefined, undefined, "custom")).toBe(
    "Client outlook alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-outlook floor", () => {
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
    ["outlook", "Order outlook is not supported; the adapter would place a plain spot order"],
    ["orderOutlook", "Order outlook alias is not supported; the adapter would place a plain spot order"],
    ["clientOutlook", "Client outlook alias is not supported; the adapter would place a plain spot order"],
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
