import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderNineteenReason } from "@/lib/orders/order-nineteen";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank nineteen aliases pass", () => {
  expect(orderNineteenReason()).toBeNull();
  expect(orderNineteenReason(undefined, undefined, undefined)).toBeNull();
  expect(orderNineteenReason(null, null, null)).toBeNull();
  expect(orderNineteenReason(false, false, false)).toBeNull();
  expect(orderNineteenReason("", "  ", "")).toBeNull();
});

test("a present nineteen alias is refused and does not halt", () => {
  expect(orderNineteenReason("high")).toBe(
    "Order nineteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderNineteenReason(19)).toBe(
    "Order nineteen is not supported; the adapter would place a plain spot order",
  );
  expect(orderNineteenReason(undefined, "low")).toBe(
    "Order nineteen alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderNineteenReason(undefined, undefined, "custom")).toBe(
    "Client nineteen alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-nineteen floor", () => {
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
    ["nineteen", "Order nineteen is not supported; the adapter would place a plain spot order"],
    ["orderNineteen", "Order nineteen alias is not supported; the adapter would place a plain spot order"],
    ["clientNineteen", "Client nineteen alias is not supported; the adapter would place a plain spot order"],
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
