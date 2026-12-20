import { expect, test } from "vitest";
import { orderOneHundredFiftyNineReason } from "@/lib/orders/order-one-hundred-fifty-nine";

test("omitted, null, false, and blank one-hundred-fifty-nine flags pass", () => {
  expect(orderOneHundredFiftyNineReason(undefined)).toBeNull();
  expect(orderOneHundredFiftyNineReason(null, null, null)).toBeNull();
  expect(orderOneHundredFiftyNineReason(false, false, false)).toBeNull();
  expect(orderOneHundredFiftyNineReason("", "  ", "\t")).toBeNull();
});

test("present one-hundred-fifty-nine flags are refused and do not halt", () => {
  expect(orderOneHundredFiftyNineReason(true)).toBe(
    "Order one-hundred-fifty-nine is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftyNineReason(undefined, 1)).toBe(
    "Order one-hundred-fifty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftyNineReason(undefined, undefined, "yes")).toBe(
    "Client one-hundred-fifty-nine alias is not supported; the adapter would place a plain spot order",
  );
  expect(orderOneHundredFiftyNineReason(0)).toBe(
    "Order one-hundred-fifty-nine is not supported; the adapter would place a plain spot order",
  );
});
