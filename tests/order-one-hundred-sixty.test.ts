import { expect, test } from "vitest";
import { orderOneHundredSixtyReason } from "@/lib/orders/order-one-hundred-sixty";

test("omitted, null, false, and blank one-hundred-sixty flags pass", () => {
  expect(orderOneHundredSixtyReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyReason(true)).toBe(
    "Order one-hundred-sixty is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyReason(undefined, 1)).toBe(
    "Order one-hundred-sixty alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyReason(0)).toBe(
    "Order one-hundred-sixty is not supported; the adapter would place a plain spot order",
  );
});
