import { ApiError } from "@/lib/api/client";
import { applyFieldErrors, isValidationFailure, toMutationFailure } from "@/lib/forms/fieldErrors";

describe("toMutationFailure", () => {
  it("keeps what the backend says to the user, not what it says when it crashes", () => {
    expect(toMutationFailure(new ApiError(404, "Gone")).message).toBe("Gone");
    expect(toMutationFailure(new ApiError(500, "SQLSTATE[42S02]")).message).toBeNull();
    expect(toMutationFailure(new TypeError("x is undefined")).message).toBeNull();
  });
});

describe("isValidationFailure", () => {
  it("needs at least one message", () => {
    expect(isValidationFailure({ message: null, errors: { phone: ["Taken"] } })).toBe(true);
    expect(isValidationFailure({ message: null, errors: { phone: [] } })).toBe(false);
    expect(isValidationFailure({ message: "No" })).toBe(false);
  });
});

describe("applyFieldErrors", () => {
  it("joins messages of one field, touches it, and returns the rest", () => {
    const form = { setFieldError: jest.fn(), setFieldTouched: jest.fn() };
    const errors = { full_name: ["A"], "files.0": ["B"], "files.1": ["C"], plan: ["D"] };

    expect(applyFieldErrors({ message: null, errors }, { full_name: "name", files: "files" }, form)).toEqual(["D"]);
    expect(form.setFieldError.mock.calls).toEqual([
      ["name", "A"],
      ["files", "B C"],
    ]);
    expect(form.setFieldTouched).toHaveBeenCalledWith("name", true, false);
  });
});
