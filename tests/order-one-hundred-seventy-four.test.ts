import { expect, test } from "vitest";
import { orderOneHundredSeventyFourReason } from "@/lib/orders/order-one-hundred-seventy-four";

test("omitted, null, false, and blank one-hundred-seventy-four flags pass", () => {
  expect(orderOneHundredSeventyFourReason(undefined)).toBeNull();
  expect(orderOneHundredSeventyFourReason(null, null, null)).toBeNull();
  expect(orderOneHundredSeventyFourReason(false, false, false)).toBeNull();
  expect(orderOneHundredSeventyFourReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-seventy-four flags are refused and do not halt", () => {
  expect(orderOneHundredSeventyFourReason(true)).toBe(
    "Order one-hundred-seventy-four is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyFourReason(undefined, 1)).toBe(
    "Order one-hundred-seventy-four alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyFourReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-seventy-four alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSeventyFourReason(0)).toBe(
    "Order one-hundred-seventy-four is not supported; the adapter would place a plain spot order",
  );
});
