import { describe, expect, it, test, vi } from "vitest";
import type { ExchangeAdapter } from "@/lib/exchange/types";
import { orderAttachmentReason } from "@/lib/orders/order-attachment";
import { OrderManager } from "@/lib/orders/order-manager";
import type { RiskState } from "@/lib/risk";

test("omitted, null, false, and blank attachment aliases pass", () => {
  expect(orderAttachmentReason()).toBeNull();
  expect(orderAttachmentReason(undefined, undefined, undefined)).toBeNull();
  expect(orderAttachmentReason(null, null, null)).toBeNull();
  expect(orderAttachmentReason(false, false, false)).toBeNull();
  expect(orderAttachmentReason("", "  ", "")).toBeNull();
});

test("a present attachment alias is refused and does not halt", () => {
  expect(orderAttachmentReason("hostile")).toBe(
    "Order attachment is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttachmentReason(1)).toBe(
    "Order attachment is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttachmentReason(undefined, "neutral")).toBe(
    "Order attachment alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderAttachmentReason(undefined, undefined, "custom")).toBe(
    "Client attachment alias is not supported; the adapter would place a plain spot order",
  );
});

describe("OrderManager order-attachment floor", () => {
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
    ["attachment", "Order attachment is not supported; the adapter would place a plain spot order"],
    ["orderAttachment", "Order attachment alias is not supported; the adapter would place a plain spot order"],
    ["clientAttachment", "Client attachment alias is not supported; the adapter would place a plain spot order"],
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
