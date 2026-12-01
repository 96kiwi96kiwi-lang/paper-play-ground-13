import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPrejudiceReason } from "@/lib/orders/order-prejudice";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank prejudice aliases pass", () => {
  expect(orderPrejudiceReason()).toBeNull();
  expect(orderPrejudiceReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPrejudiceReason(null, null, null)).toBeNull();
  expect(orderPrejudiceReason(false, false, false)).toBeNull();
  expect(orderPrejudiceReason("", "  ", "")).toBeNull();
});

test("a present prejudice alias is refused and does not halt", () => {
  expect(orderPrejudiceReason("hostile")).toBe(
    "Order prejudice is not supported; the adapter would place a plain spot order",
  );
  expect(orderPrejudiceReason(1)).toBe(
    "Order prejudice is not supported; the adapter would place a plain spot order",
  );
  expect(orderPrejudiceReason(undefined, "neutral")).toBe(
    "Order prejudice alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPrejudiceReason(undefined, undefined, "custom")).toBe(
    "Client prejudice alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-prejudice floor", () => {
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
    ["prejudice", "Order prejudice is not supported; the adapter would place a plain spot order"],
    ["orderPrejudice", "Order prejudice alias is not supported; the adapter would place a plain spot order"],
    ["clientPrejudice", "Client prejudice alias is not supported; the adapter would place a plain spot order"],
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
