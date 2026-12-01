import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAspectReason } from "@/lib/orders/order-aspect";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank aspect aliases pass", () => {
  expect(orderAspectReason()).toBeNull();
  expect(orderAspectReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAspectReason(null, null, null)).toBeNull();
  expect(orderAspectReason(false, false, false)).toBeNull();
  expect(orderAspectReason("", "  ", "")).toBeNull();
});

test("a present aspect alias is refused and does not halt", () => {
  expect(orderAspectReason("forward")).toBe(
    "Order aspect is not supported; the adapter would place a plain spot order",
  );
  expect(orderAspectReason(1)).toBe(
    "Order aspect is not supported; the adapter would place a plain spot order",
  );
  expect(orderAspectReason(undefined, "standard")).toBe(
    "Order aspect alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAspectReason(undefined, undefined, "custom")).toBe(
    "Client aspect alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-aspect floor", () => {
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
    ["aspect", "Order aspect is not supported; the adapter would place a plain spot order"],
    ["orderAspect", "Order aspect alias is not supported; the adapter would place a plain spot order"],
    ["clientAspect", "Client aspect alias is not supported; the adapter would place a plain spot order"],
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
