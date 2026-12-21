import { expect, test } from "vitest";
import { orderOneHundredSeventyFiveReason } from "@/lib/orders/order-one-hundred-seventy-five";

test("omitted, null, false, and blank one-hundred-seventy-five flags pass", () => {
  expect(orderOneHundredSeventyFiveReason(undefined)).toBeNull();
  expect(orderOneHundredSeventyFiveReason(null, null, null)).toBeNull();
  expect(orderOneHundredSeventyFiveReason(false, false, false)).toBeNull();
  expect(orderOneHundredSeventyFiveReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-seventy-five flags are refused and do not halt", () => {
  expect(orderOneHundredSeventyFiveReason(true)).toBe(
    "Order one-hundred-seventy-five is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyFiveReason(undefined, 1)).toBe(
    "Order one-hundred-seventy-five alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyFiveReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-seventy-five alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyFiveReason(0)).toBe(
    "Order one-hundred-seventy-five is not supported; the adapter would place a plain spot order",
  );
});
