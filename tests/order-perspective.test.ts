import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPerspectiveReason } from "@/lib/orders/order-perspective";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank perspective aliases pass", () => {
  expect(orderPerspectiveReason()).toBeNull();
  expect(orderPerspectiveReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPerspectiveReason(null, null, null)).toBeNull();
  expect(orderPerspectiveReason(false, false, false)).toBeNull();
  expect(orderPerspectiveReason("", "  ", "")).toBeNull();
});

test("a present perspective alias is refused and does not halt", () => {
  expect(orderPerspectiveReason("forward")).toBe(
    "Order perspective is not supported; the adapter would place a plain spot order",
  );
  expect(orderPerspectiveReason(1)).toBe(
    "Order perspective is not supported; the adapter would place a plain spot order",
  );
  expect(orderPerspectiveReason(undefined, "standard")).toBe(
    "Order perspective alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPerspectiveReason(undefined, undefined, "custom")).toBe(
    "Client perspective alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-perspective floor", () => {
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
    ["perspective", "Order perspective is not supported; the adapter would place a plain spot order"],
    ["orderPerspective", "Order perspective alias is not supported; the adapter would place a plain spot order"],
    ["clientPerspective", "Client perspective alias is not supported; the adapter would place a plain spot order"],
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
