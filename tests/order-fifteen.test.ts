import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFifteenReason } from "@/lib/orders/order-fifteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank fifteen aliases pass", () => {
  expect(orderFifteenReason()).toBeNull();
  expect(orderFifteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFifteenReason(null, null, null)).toBeNull();
  expect(orderFifteenReason(false, false, false)).toBeNull();
  expect(orderFifteenReason("", "  ", "")).toBeNull();
});

test("a present fifteen alias is refused and does not halt", () => {
  expect(orderFifteenReason("high")).toBe(
    "Order fifteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderFifteenReason(15)).toBe(
    "Order fifteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderFifteenReason(undefined, "low")).toBe(
    "Order fifteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFifteenReason(undefined, undefined, "custom")).toBe(
    "Client fifteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-fifteen floor", () => {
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
    ["fifteen", "Order fifteen is not supported; the adapter would place a plain spot order"],
    ["orderFifteen", "Order fifteen alias is not supported; the adapter would place a plain spot order"],
    ["clientFifteen", "Client fifteen alias is not supported; the adapter would place a plain spot order"],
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
