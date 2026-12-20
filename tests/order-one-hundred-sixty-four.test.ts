import { expect, test } from "vitest";
import { orderOneHundredSixtyFourReason } from "@/lib/orders/order-one-hundred-sixty-four";

test("omitted, null, false, and blank one-hundred-sixty-four flags pass", () => {
  expect(orderOneHundredSixtyFourReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyFourReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyFourReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyFourReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-four flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyFourReason(true)).toBe(
    "Order one-hundred-sixty-four is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyFourReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-four alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyFourReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-four alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyFourReason(0)).toBe(
    "Order one-hundred-sixty-four is not supported; the adapter would place a plain spot order",
  );
});
