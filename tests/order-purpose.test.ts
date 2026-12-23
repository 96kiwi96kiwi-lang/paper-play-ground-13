import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPurposeReason } from "@/lib/orders/order-purpose";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, blank, and false pass", () => {
  expect(orderPurposeReason(undefined)).toBeNull();
  expect(orderPurposeReason(null, null, null)).toBeNull();
  expect(orderPurposeReason("", "  ", false)).toBeNull();
  expect(orderPurposeReason(false, false, false)).toBeNull();
});

test("a present purpose is refused and does not halt", () => {
  expect(orderPurposeReason("hedge")).toBe(
    "Order purpose is not supported; the adapter would place a plain spot order",
  );
  expect(orderPurposeReason(0)).toBe(
    "Order purpose is not supported; the adapter would place a plain spot order",
  );
  expect(orderPurposeReason(undefined, "rebalance")).toBe(
    "Order purpose alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPurposeReason(undefined, undefined, "client-only")).toBe(
    "Client purpose alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPurposeReason(undefined, undefined, true)).toBe(
    "Client purpose alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-purpose floor", () => {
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
    ["purpose", "Order purpose is not supported; the adapter would place a plain spot order"],
    ["orderPurpose", "Order purpose alias is not supported; the adapter would place a plain spot order"],
    ["clientPurpose", "Client purpose alias is not supported; the adapter would place a plain spot order"],
  ] as const)("refuses a present %s before the adapter", async (field, reason) => {
    const placeMarketOrder = vi.fn();
    const placeLimitOrder = vi.fn();
    const adapter = {
      name: "paper",
      placeMarketOrder,
      placeLimitOrder,
    } as unknown as ExchangeAdapter;

    const manager = new OrderManager(adapter);
    const intent = {
      symbol: "BTC-USDT",
      side: "buy",
      type: "market",
      amount: 0.01,
      [field]: "hedge",
    };

    const result = await manager.submit(intent, riskState);
    expect(result).toEqual({ ok: false, reason });
    expect(placeMarketOrder).not.toHaveBeenCalled();
    expect(placeLimitOrder).not.toHaveBeenCalled();
    expect(manager.seenOrders()).toEqual([]);
  });

  it("passes when purpose aliases are absent and reaches the adapter", async () => {
    const placeMarketOrder = vi.fn(async () => ({
      id: "fill-1",
      symbol: "BTC/USDT",
      side: "buy" as const,
      type: "market" as const,
      amount: 0.01,
      price: 50_000,
      status: "closed",
      filled: 0.01,
      remaining: 0,
      cost: 500,
      timestamp: Date.now(),
    }));
    const placeLimitOrder = vi.fn();
    const adapter = {
      name: "paper",
      placeMarketOrder,
      placeLimitOrder,
    } as unknown as ExchangeAdapter;

    const manager = new OrderManager(adapter);
    const intent = {
      symbol: "BTC-USDT",
      side: "buy",
      type: "market",
      amount: 0.01,
      markPrice: 50_000,
      quotedAt: Date.now(),
    };

    const result = await manager.submit(intent, riskState);
    expect(result.ok).toBe(true);
    expect(placeMarketOrder).toHaveBeenCalledTimes(1);
    expect(placeLimitOrder).not.toHaveBeenCalled();
    expect(manager.seenOrders()).toHaveLength(1);
  });
});
