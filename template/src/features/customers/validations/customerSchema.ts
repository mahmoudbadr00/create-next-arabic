import * as Yup from "yup";

import type { Translate } from "@/types/i18n";
import { toLatinDigits } from "@/utils/toLatinDigits";
import { customerStatuses } from "../constants/customerStatuses";

/** Takes `t`, so the messages follow the language on screen. Runs on the server too. */
export const customerSchema = (t: Translate) =>
  Yup.object({
    name: Yup.string()
      .trim()
      .required(t("This field is required."))
      .min(3, t("Enter at least {{min}} characters.", { min: 3 }))
      .max(120, t("Enter at most {{max}} characters.", { max: 120 })),
    phone: Yup.string()
      .required(t("This field is required."))
      // The shape of any phone number. A country's own rules belong to a dedicated library.
      .test("phone", t("Enter a valid phone number."), (value) =>
        /^\+?\d{8,15}$/.test(toLatinDigits(value ?? "").replace(/[\s()-]/g, "")),
      ),
    email: Yup.string().trim().email(t("Enter a valid email address.")),
    status: Yup.string().oneOf(customerStatuses, t("Choose one of the options.")),
  });
