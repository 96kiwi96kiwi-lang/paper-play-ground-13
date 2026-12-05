import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderShortageReason } from "@/lib/orders/order-shortage";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank shortage aliases pass", () => {
  expect(orderShortageReason()).toBeNull();
  expect(orderShortageReason(undefined, undefined, undefined)).toBeNull();
  expect(orderShortageReason(null, null, null)).toBeNull();
  expect(orderShortageReason(false, false, false)).toBeNull();
  expect(orderShortageReason("", "  ", "")).toBeNull();
});

test("a present shortage alias is refused and does not halt", () => {
  expect(orderShortageReason("high")).toBe(
    "Order shortage is not supported; the adapter would place a plain spot order",
  );
  expect(orderShortageReason(1)).toBe(
    "Order shortage is not supported; the adapter would place a plain spot order",
  );
  expect(orderShortageReason(undefined, "low")).toBe(
    "Order shortage alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderShortageReason(undefined, undefined, "custom")).toBe(
    "Client shortage alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-shortage floor", () => {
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
    ["shortage", "Order shortage is not supported; the adapter would place a plain spot order"],
    ["orderShortage", "Order shortage alias is not supported; the adapter would place a plain spot order"],
    ["clientShortage", "Client shortage alias is not supported; the adapter would place a plain spot order"],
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
