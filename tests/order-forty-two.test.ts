import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFortyTwoReason } from "@/lib/orders/order-forty-two";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank forty-two aliases pass", () => {
  expect(orderFortyTwoReason()).toBeNull();
  expect(orderFortyTwoReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFortyTwoReason(null, null, null)).toBeNull();
  expect(orderFortyTwoReason(false, false, false)).toBeNull();
  expect(orderFortyTwoReason("", "  ", "")).toBeNull();
});

test("a present forty-two alias is refused and does not halt", () => {
  expect(orderFortyTwoReason("high")).toBe(
    "Order forty-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyTwoReason(42)).toBe(
    "Order forty-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyTwoReason(undefined, "low")).toBe(
    "Order forty-two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyTwoReason(undefined, undefined, "custom")).toBe(
    "Client forty-two alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-forty-two floor", () => {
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
    ["fortyTwo", "Order forty-two is not supported; the adapter would place a plain spot order"],
    ["orderFortyTwo", "Order forty-two alias is not supported; the adapter would place a plain spot order"],
    ["clientFortyTwo", "Client forty-two alias is not supported; the adapter would place a plain spot order"],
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
