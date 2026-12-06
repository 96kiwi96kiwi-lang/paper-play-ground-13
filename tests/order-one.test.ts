import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderOneReason } from "@/lib/orders/order-one";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank one aliases pass", () => {
  expect(orderOneReason()).toBeNull();
  expect(orderOneReason(undefined, undefined, undefined)).toBeNull();
  expect(orderOneReason(null, null, null)).toBeNull();
  expect(orderOneReason(false, false, false)).toBeNull();
  expect(orderOneReason("", "  ", "")).toBeNull();
});

test("a present one alias is refused and does not halt", () => {
  expect(orderOneReason("high")).toBe(
    "Order one is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneReason(1)).toBe(
    "Order one is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneReason(undefined, "low")).toBe(
    "Order one alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneReason(undefined, undefined, "custom")).toBe(
    "Client one alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-one floor", () => {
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
    ["one", "Order one is not supported; the adapter would place a plain spot order"],
    ["orderOne", "Order one alias is not supported; the adapter would place a plain spot order"],
    ["clientOne", "Client one alias is not supported; the adapter would place a plain spot order"],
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
