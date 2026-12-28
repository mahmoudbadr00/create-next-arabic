import { toCustomerPayload } from "../utils/customerMappers";
import { customerSchema } from "../validations/customerSchema";

const valid = { name: "سارة محمود", phone: "٠١٠٠ ١٢٣ ٤٥٦٧", email: "", status: "active" as const };
const schema = customerSchema((key) => key);

describe("customerSchema", () => {
  it("accepts a number typed on an Arabic keyboard", () => {
    expect(schema.isValidSync(valid)).toBe(true);
  });

  it.each([
    [{ name: " " }],
    [{ name: "سا" }],
    [{ phone: "" }],
    [{ phone: "123" }],
    [{ phone: "0100abc4567" }],
    [{ email: "nope" }],
    [{ status: "gone" }],
  ])("refuses %j", (patch) => {
    expect(schema.isValidSync({ ...valid, ...patch })).toBe(false);
  });
});

describe("toCustomerPayload", () => {
  it("sends trimmed text, a bare number and null for an empty email", () => {
    expect(toCustomerPayload({ ...valid, name: "  سارة محمود " })).toEqual({
      full_name: "سارة محمود",
      phone: "01001234567",
      email: null,
      status: "active",
    });
  });
});
