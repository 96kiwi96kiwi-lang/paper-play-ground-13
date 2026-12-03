import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderCharmReason } from "@/lib/orders/order-charm";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank charm aliases pass", () => {
  expect(orderCharmReason()).toBeNull();
  expect(orderCharmReason(undefined, undefined, undefined)).toBeNull();
  expect(orderCharmReason(null, null, null)).toBeNull();
  expect(orderCharmReason(false, false, false)).toBeNull();
  expect(orderCharmReason("", "  ", "")).toBeNull();
});

test("a present charm alias is refused and does not halt", () => {
  expect(orderCharmReason("hostile")).toBe(
    "Order charm is not supported; the adapter would place a plain spot order",
  );
  expect(orderCharmReason(1)).toBe(
    "Order charm is not supported; the adapter would place a plain spot order",
  );
  expect(orderCharmReason(undefined, "neutral")).toBe(
    "Order charm alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderCharmReason(undefined, undefined, "custom")).toBe(
    "Client charm alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-charm floor", () => {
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
    ["charm", "Order charm is not supported; the adapter would place a plain spot order"],
    ["orderCharm", "Order charm alias is not supported; the adapter would place a plain spot order"],
    ["clientCharm", "Client charm alias is not supported; the adapter would place a plain spot order"],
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
