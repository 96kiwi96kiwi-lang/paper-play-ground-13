import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderNilReason } from "@/lib/orders/order-nil";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank nil aliases pass", () => {
  expect(orderNilReason()).toBeNull();
  expect(orderNilReason(undefined, undefined, undefined)).toBeNull();
  expect(orderNilReason(null, null, null)).toBeNull();
  expect(orderNilReason(false, false, false)).toBeNull();
  expect(orderNilReason("", "  ", "")).toBeNull();
});

test("a present nil alias is refused and does not halt", () => {
  expect(orderNilReason("high")).toBe(
    "Order nil is not supported; the adapter would place a plain spot order",
  );
  expect(orderNilReason(1)).toBe(
    "Order nil is not supported; the adapter would place a plain spot order",
  );
  expect(orderNilReason(undefined, "low")).toBe(
    "Order nil alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderNilReason(undefined, undefined, "custom")).toBe(
    "Client nil alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-nil floor", () => {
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
    ["nil", "Order nil is not supported; the adapter would place a plain spot order"],
    ["orderNil", "Order nil alias is not supported; the adapter would place a plain spot order"],
    ["clientNil", "Client nil alias is not supported; the adapter would place a plain spot order"],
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
