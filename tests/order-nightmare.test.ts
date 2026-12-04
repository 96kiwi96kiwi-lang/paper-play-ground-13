import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderNightmareReason } from "@/lib/orders/order-nightmare";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank nightmare aliases pass", () => {
  expect(orderNightmareReason()).toBeNull();
  expect(orderNightmareReason(undefined, undefined, undefined)).toBeNull();
  expect(orderNightmareReason(null, null, null)).toBeNull();
  expect(orderNightmareReason(false, false, false)).toBeNull();
  expect(orderNightmareReason("", "  ", "")).toBeNull();
});

test("a present nightmare alias is refused and does not halt", () => {
  expect(orderNightmareReason("high")).toBe(
    "Order nightmare is not supported; the adapter would place a plain spot order",
  );
  expect(orderNightmareReason(1)).toBe(
    "Order nightmare is not supported; the adapter would place a plain spot order",
  );
  expect(orderNightmareReason(undefined, "low")).toBe(
    "Order nightmare alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderNightmareReason(undefined, undefined, "custom")).toBe(
    "Client nightmare alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-nightmare floor", () => {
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
    ["nightmare", "Order nightmare is not supported; the adapter would place a plain spot order"],
    ["orderNightmare", "Order nightmare alias is not supported; the adapter would place a plain spot order"],
    ["clientNightmare", "Client nightmare alias is not supported; the adapter would place a plain spot order"],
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
