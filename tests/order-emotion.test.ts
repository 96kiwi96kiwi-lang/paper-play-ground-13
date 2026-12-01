import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderEmotionReason } from "@/lib/orders/order-emotion";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank emotion aliases pass", () => {
  expect(orderEmotionReason()).toBeNull();
  expect(orderEmotionReason(undefined, undefined, undefined)).toBeNull();
  expect(orderEmotionReason(null, null, null)).toBeNull();
  expect(orderEmotionReason(false, false, false)).toBeNull();
  expect(orderEmotionReason("", "  ", "")).toBeNull();
});

test("a present emotion alias is refused and does not halt", () => {
  expect(orderEmotionReason("positive")).toBe(
    "Order emotion is not supported; the adapter would place a plain spot order",
  );
  expect(orderEmotionReason(1)).toBe(
    "Order emotion is not supported; the adapter would place a plain spot order",
  );
  expect(orderEmotionReason(undefined, "neutral")).toBe(
    "Order emotion alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderEmotionReason(undefined, undefined, "custom")).toBe(
    "Client emotion alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-emotion floor", () => {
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
    ["emotion", "Order emotion is not supported; the adapter would place a plain spot order"],
    ["orderEmotion", "Order emotion alias is not supported; the adapter would place a plain spot order"],
    ["clientEmotion", "Client emotion alias is not supported; the adapter would place a plain spot order"],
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
