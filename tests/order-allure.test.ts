import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAllureReason } from "@/lib/orders/order-allure";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank allure aliases pass", () => {
  expect(orderAllureReason()).toBeNull();
  expect(orderAllureReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAllureReason(null, null, null)).toBeNull();
  expect(orderAllureReason(false, false, false)).toBeNull();
  expect(orderAllureReason("", "  ", "")).toBeNull();
});

test("a present allure alias is refused and does not halt", () => {
  expect(orderAllureReason("hostile")).toBe(
    "Order allure is not supported; the adapter would place a plain spot order",
  );
  expect(orderAllureReason(1)).toBe(
    "Order allure is not supported; the adapter would place a plain spot order",
  );
  expect(orderAllureReason(undefined, "neutral")).toBe(
    "Order allure alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAllureReason(undefined, undefined, "custom")).toBe(
    "Client allure alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-allure floor", () => {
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
    ["allure", "Order allure is not supported; the adapter would place a plain spot order"],
    ["orderAllure", "Order allure alias is not supported; the adapter would place a plain spot order"],
    ["clientAllure", "Client allure alias is not supported; the adapter would place a plain spot order"],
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
