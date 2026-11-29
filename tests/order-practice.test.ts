import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPracticeReason } from "@/lib/orders/order-practice";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank practice aliases pass", () => {
  expect(orderPracticeReason()).toBeNull();
  expect(orderPracticeReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPracticeReason(null, null, null)).toBeNull();
  expect(orderPracticeReason(false, false, false)).toBeNull();
  expect(orderPracticeReason("", "  ", "")).toBeNull();
});

test("a present practice alias is refused and does not halt", () => {
  expect(orderPracticeReason("daily")).toBe(
    "Order practice is not supported; the adapter would place a plain spot order",
  );
  expect(orderPracticeReason(1)).toBe(
    "Order practice is not supported; the adapter would place a plain spot order",
  );
  expect(orderPracticeReason(undefined, "standard")).toBe(
    "Order practice alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPracticeReason(undefined, undefined, "custom")).toBe(
    "Client practice alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-practice floor", () => {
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
    ["practice", "Order practice is not supported; the adapter would place a plain spot order"],
    ["orderPractice", "Order practice alias is not supported; the adapter would place a plain spot order"],
    ["clientPractice", "Client practice alias is not supported; the adapter would place a plain spot order"],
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
