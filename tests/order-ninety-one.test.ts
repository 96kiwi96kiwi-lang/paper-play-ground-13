import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderNinetyOneReason } from "@/lib/orders/order-ninety-one";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank ninety-one aliases pass", () => {
  expect(orderNinetyOneReason()).toBeNull();
  expect(orderNinetyOneReason(undefined, undefined, undefined)).toBeNull();
  expect(orderNinetyOneReason(null, null, null)).toBeNull();
  expect(orderNinetyOneReason(false, false, false)).toBeNull();
  expect(orderNinetyOneReason("", "  ", "")).toBeNull();
});

test("a present ninety-one alias is refused and does not halt", () => {
  expect(orderNinetyOneReason("high")).toBe(
    "Order ninety-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyOneReason(1)).toBe(
    "Order ninety-one is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyOneReason(undefined, "low")).toBe(
    "Order ninety-one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderNinetyOneReason(undefined, undefined, "custom")).toBe(
    "Client ninety-one alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-ninety-one floor", () => {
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
    ["ninetyOne", "Order ninety-one is not supported; the adapter would place a plain spot order"],
    ["orderNinetyOne", "Order ninety-one alias is not supported; the adapter would place a plain spot order"],
    ["clientNinetyOne", "Client ninety-one alias is not supported; the adapter would place a plain spot order"],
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
