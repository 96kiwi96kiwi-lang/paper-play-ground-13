import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderFortyOneReason } from "@/lib/orders/order-forty-one";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank forty-one aliases pass", () => {
  expect(orderFortyOneReason()).toBeNull();
  expect(orderFortyOneReason(undefined, undefined, undefined)).toBeNull();
  expect(orderFortyOneReason(null, null, null)).toBeNull();
  expect(orderFortyOneReason(false, false, false)).toBeNull();
  expect(orderFortyOneReason("", "  ", "")).toBeNull();
});

test("a present forty-one alias is refused and does not halt", () => {
  expect(orderFortyOneReason("high")).toBe(
    "Order forty-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyOneReason(41)).toBe(
    "Order forty-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyOneReason(undefined, "low")).toBe(
    "Order forty-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderFortyOneReason(undefined, undefined, "custom")).toBe(
    "Client forty-one alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-forty-one floor", () => {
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
    ["fortyOne", "Order forty-one is not supported; the adapter would place a plain spot order"],
    ["orderFortyOne", "Order forty-one alias is not supported; the adapter would place a plain spot order"],
    ["clientFortyOne", "Client forty-one alias is not supported; the adapter would place a plain spot order"],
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
