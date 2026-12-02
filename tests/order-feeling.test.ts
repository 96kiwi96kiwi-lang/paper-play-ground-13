import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFeelingReason } from "@/lib/orders/order-feeling";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank feeling aliases pass", () => {
  expect(orderFeelingReason()).toBeNull();
  expect(orderFeelingReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFeelingReason(null, null, null)).toBeNull();
  expect(orderFeelingReason(false, false, false)).toBeNull();
  expect(orderFeelingReason("", "  ", "")).toBeNull();
});

test("a present feeling alias is refused and does not halt", () => {
  expect(orderFeelingReason("positive")).toBe(
    "Order feeling is not supported; the adapter would place a plain spot order",
  );
  expect(orderFeelingReason(1)).toBe(
    "Order feeling is not supported; the adapter would place a plain spot order",
  );
  expect(orderFeelingReason(undefined, "neutral")).toBe(
    "Order feeling alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFeelingReason(undefined, undefined, "custom")).toBe(
    "Client feeling alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-feeling floor", () => {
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
    ["feeling", "Order feeling is not supported; the adapter would place a plain spot order"],
    ["orderFeeling", "Order feeling alias is not supported; the adapter would place a plain spot order"],
    ["clientFeeling", "Client feeling alias is not supported; the adapter would place a plain spot order"],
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
