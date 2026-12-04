import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPhobiaReason } from "@/lib/orders/order-phobia";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank phobia aliases pass", () => {
  expect(orderPhobiaReason()).toBeNull();
  expect(orderPhobiaReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPhobiaReason(null, null, null)).toBeNull();
  expect(orderPhobiaReason(false, false, false)).toBeNull();
  expect(orderPhobiaReason("", "  ", "")).toBeNull();
});

test("a present phobia alias is refused and does not halt", () => {
  expect(orderPhobiaReason("high")).toBe(
    "Order phobia is not supported; the adapter would place a plain spot order",
  );
  expect(orderPhobiaReason(1)).toBe(
    "Order phobia is not supported; the adapter would place a plain spot order",
  );
  expect(orderPhobiaReason(undefined, "low")).toBe(
    "Order phobia alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPhobiaReason(undefined, undefined, "custom")).toBe(
    "Client phobia alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-phobia floor", () => {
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
    ["phobia", "Order phobia is not supported; the adapter would place a plain spot order"],
    ["orderPhobia", "Order phobia alias is not supported; the adapter would place a plain spot order"],
    ["clientPhobia", "Client phobia alias is not supported; the adapter would place a plain spot order"],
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
