import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderHorrorReason } from "@/lib/orders/order-horror";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank horror aliases pass", () => {
  expect(orderHorrorReason()).toBeNull();
  expect(orderHorrorReason(undefined, undefined, undefined)).toBeNull();
  expect(orderHorrorReason(null, null, null)).toBeNull();
  expect(orderHorrorReason(false, false, false)).toBeNull();
  expect(orderHorrorReason("", "  ", "")).toBeNull();
});

test("a present horror alias is refused and does not halt", () => {
  expect(orderHorrorReason("high")).toBe(
    "Order horror is not supported; the adapter would place a plain spot order",
  );
  expect(orderHorrorReason(1)).toBe(
    "Order horror is not supported; the adapter would place a plain spot order",
  );
  expect(orderHorrorReason(undefined, "low")).toBe(
    "Order horror alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderHorrorReason(undefined, undefined, "custom")).toBe(
    "Client horror alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-horror floor", () => {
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
    ["horror", "Order horror is not supported; the adapter would place a plain spot order"],
    ["orderHorror", "Order horror alias is not supported; the adapter would place a plain spot order"],
    ["clientHorror", "Client horror alias is not supported; the adapter would place a plain spot order"],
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
