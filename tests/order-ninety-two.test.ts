import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderNinetyTwoReason } from "@/lib/orders/order-ninety-two";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank ninety-two aliases pass", () => {
  expect(orderNinetyTwoReason()).toBeNull();
  expect(orderNinetyTwoReason(undefined, undefined, undefined)).toBeNull();
  expect(orderNinetyTwoReason(null, null, null)).toBeNull();
  expect(orderNinetyTwoReason(false, false, false)).toBeNull();
  expect(orderNinetyTwoReason("", "  ", "")).toBeNull();
});

test("a present ninety-two alias is refused and does not halt", () => {
  expect(orderNinetyTwoReason("high")).toBe(
    "Order ninety-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyTwoReason(1)).toBe(
    "Order ninety-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyTwoReason(undefined, "low")).toBe(
    "Order ninety-two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyTwoReason(undefined, undefined, "custom")).toBe(
    "Client ninety-two alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-ninety-two floor", () => {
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
    ["ninetyTwo", "Order ninety-two is not supported; the adapter would place a plain spot order"],
    ["orderNinetyTwo", "Order ninety-two alias is not supported; the adapter would place a plain spot order"],
    ["clientNinetyTwo", "Client ninety-two alias is not supported; the adapter would place a plain spot order"],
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
