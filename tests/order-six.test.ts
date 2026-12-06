import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderSixReason } from "@/lib/orders/order-six";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank six aliases pass", () => {
  expect(orderSixReason()).toBeNull();
  expect(orderSixReason(undefined, undefined, undefined)).toBeNull();
  expect(orderSixReason(null, null, null)).toBeNull();
  expect(orderSixReason(false, false, false)).toBeNull();
  expect(orderSixReason("", "  ", "")).toBeNull();
});

test("a present six alias is refused and does not halt", () => {
  expect(orderSixReason("high")).toBe(
    "Order six is not supported; the adapter would place a plain spot order",
  );
  expect(orderSixReason(6)).toBe(
    "Order six is not supported; the adapter would place a plain spot order",
  );
  expect(orderSixReason(undefined, "low")).toBe(
    "Order six alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderSixReason(undefined, undefined, "custom")).toBe(
    "Client six alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-six floor", () => {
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
    ["six", "Order six is not supported; the adapter would place a plain spot order"],
    ["orderSix", "Order six alias is not supported; the adapter would place a plain spot order"],
    ["clientSix", "Client six alias is not supported; the adapter would place a plain spot order"],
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
