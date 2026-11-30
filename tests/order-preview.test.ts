import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderPreviewReason } from "@/lib/orders/order-preview";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank preview aliases pass", () => {
  expect(orderPreviewReason()).toBeNull();
  expect(orderPreviewReason(undefined, undefined, undefined)).toBeNull();
  expect(orderPreviewReason(null, null, null)).toBeNull();
  expect(orderPreviewReason(false, false, false)).toBeNull();
  expect(orderPreviewReason("", "  ", "")).toBeNull();
});

test("a present preview alias is refused and does not halt", () => {
  expect(orderPreviewReason("daily")).toBe(
    "Order preview is not supported; the adapter would place a plain spot order",
  );
  expect(orderPreviewReason(1)).toBe(
    "Order preview is not supported; the adapter would place a plain spot order",
  );
  expect(orderPreviewReason(undefined, "standard")).toBe(
    "Order preview alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderPreviewReason(undefined, undefined, "custom")).toBe(
    "Client preview alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-preview floor", () => {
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
    ["preview", "Order preview is not supported; the adapter would place a plain spot order"],
    ["orderPreview", "Order preview alias is not supported; the adapter would place a plain spot order"],
    ["clientPreview", "Client preview alias is not supported; the adapter would place a plain spot order"],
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
