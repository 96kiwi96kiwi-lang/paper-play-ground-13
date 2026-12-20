import { expect, test } from "vitest";
import { orderOneHundredSixtyTwoReason } from "@/lib/orders/order-one-hundred-sixty-two";

test("omitted, null, false, and blank one-hundred-sixty-two flags pass", () => {
  expect(orderOneHundredSixtyTwoReason(undefined)).toBeNull();
  expect(orderOneHundredSixtyTwoReason(null, null, null)).toBeNull();
  expect(orderOneHundredSixtyTwoReason(false, false, false)).toBeNull();
  expect(orderOneHundredSixtyTwoReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-sixty-two flags are refused and do not halt", () => {
  expect(orderOneHundredSixtyTwoReason(true)).toBe(
    "Order one-hundred-sixty-two is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyTwoReason(undefined, 1)).toBe(
    "Order one-hundred-sixty-two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyTwoReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-sixty-two alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredSixtyTwoReason(0)).toBe(
    "Order one-hundred-sixty-two is not supported; the adapter would place a plain spot order",
  );
});
