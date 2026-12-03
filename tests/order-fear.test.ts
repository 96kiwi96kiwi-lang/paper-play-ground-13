import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFearReason } from "@/lib/orders/order-fear";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank fear aliases pass", () => {
  expect(orderFearReason()).toBeNull();
  expect(orderFearReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFearReason(null, null, null)).toBeNull();
  expect(orderFearReason(false, false, false)).toBeNull();
  expect(orderFearReason("", "  ", "")).toBeNull();
});

test("a present fear alias is refused and does not halt", () => {
  expect(orderFearReason("high")).toBe(
    "Order fear is not supported; the adapter would place a plain spot order",
  );
  expect(orderFearReason(1)).toBe(
    "Order fear is not supported; the adapter would place a plain spot order",
  );
  expect(orderFearReason(undefined, "low")).toBe(
    "Order fear alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFearReason(undefined, undefined, "custom")).toBe(
    "Client fear alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-fear floor", () => {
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
    ["fear", "Order fear is not supported; the adapter would place a plain spot order"],
    ["orderFear", "Order fear alias is not supported; the adapter would place a plain spot order"],
    ["clientFear", "Client fear alias is not supported; the adapter would place a plain spot order"],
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
