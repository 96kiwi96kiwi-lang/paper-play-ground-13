import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderNineReason } from "@/lib/orders/order-nine";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank nine aliases pass", () => {
  expect(orderNineReason()).toBeNull();
  expect(orderNineReason(undefined, undefined, undefined)).toBeNull();
  expect(orderNineReason(null, null, null)).toBeNull();
  expect(orderNineReason(false, false, false)).toBeNull();
  expect(orderNineReason("", "  ", "")).toBeNull();
});

test("a present nine alias is refused and does not halt", () => {
  expect(orderNineReason("high")).toBe(
    "Order nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderNineReason(9)).toBe(
    "Order nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderNineReason(undefined, "low")).toBe(
    "Order nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderNineReason(undefined, undefined, "custom")).toBe(
    "Client nine alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-nine floor", () => {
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
    ["nine", "Order nine is not supported; the adapter would place a plain spot order"],
    ["orderNine", "Order nine alias is not supported; the adapter would place a plain spot order"],
    ["clientNine", "Client nine alias is not supported; the adapter would place a plain spot order"],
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
