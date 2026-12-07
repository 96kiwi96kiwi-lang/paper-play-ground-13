import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderElevenReason } from "@/lib/orders/order-eleven";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank eleven aliases pass", () => {
  expect(orderElevenReason()).toBeNull();
  expect(orderElevenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderElevenReason(null, null, null)).toBeNull();
  expect(orderElevenReason(false, false, false)).toBeNull();
  expect(orderElevenReason("", "  ", "")).toBeNull();
});

test("a present eleven alias is refused and does not halt", () => {
  expect(orderElevenReason("high")).toBe(
    "Order eleven is not supported; the adapter would place a plain spot order",
  );
  expect(orderElevenReason(11)).toBe(
    "Order eleven is not supported; the adapter would place a plain spot order",
  );
  expect(orderElevenReason(undefined, "low")).toBe(
    "Order eleven alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderElevenReason(undefined, undefined, "custom")).toBe(
    "Client eleven alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-eleven floor", () => {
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
    ["eleven", "Order eleven is not supported; the adapter would place a plain spot order"],
    ["orderEleven", "Order eleven alias is not supported; the adapter would place a plain spot order"],
    ["clientEleven", "Client eleven alias is not supported; the adapter would place a plain spot order"],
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
