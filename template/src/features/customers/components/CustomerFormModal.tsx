"use client";

import { useMemo } from "react";
import { Form, Formik } from "formik";
import toast from "react-hot-toast";

import FocusFirstError from "@/components/form/FocusFirstError";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import { Button } from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { useI18n } from "@/context/I18nProvider";
import { applyFieldErrors } from "@/lib/forms/fieldErrors";
import type { MutationFailure } from "@/types/mutation";
import { customerFieldErrorMap } from "../constants/customerFieldErrorMap";
import { customerStatuses, customerStatusLabels } from "../constants/customerStatuses";
import type { CustomerFormValues, CustomerView } from "../interfaces/CustomerView";
import { customerSchema } from "../validations/customerSchema";

const emptyCustomer: CustomerFormValues = { name: "", phone: "", email: "", status: "active" };

interface CustomerFormModalProps {
  /** The customer to edit; omit it to add one. */
  customer?: CustomerView;
  onSubmit: (values: CustomerFormValues) => Promise<MutationFailure | null>;
  onClose: () => void;
}

export default function CustomerFormModal({ customer, onSubmit, onClose }: CustomerFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => customerSchema(t), [t]);

  return (
    <Formik<CustomerFormValues>
      initialValues={customer ?? emptyCustomer}
      validationSchema={schema}
      // A blur would revalidate and wipe a message the server just sent.
      validateOnBlur={false}
      onSubmit={async (values, form) => {
        const failure = await onSubmit(values);
        if (!failure) return onClose();
        const unmapped = applyFieldErrors(failure, customerFieldErrorMap, form);
        if (unmapped.length > 0) toast.error(unmapped.join(" "));
      }}
    >
      {({ isSubmitting }) => (
        <Modal title={customer ? t("Edit customer") : t("Add customer")} busy={isSubmitting} onClose={onClose}>
          <Form noValidate className="grid gap-4">
            <InputField name="name" label={t("Customer name")} autoComplete="off" required />
            <InputField name="phone" label={t("Phone")} type="tel" dir="ltr" autoComplete="off" required />
            <InputField name="email" label={t("Email")} type="email" dir="ltr" autoComplete="off" />
            <SelectField
              name="status"
              label={t("Status")}
              options={customerStatuses.map((status) => ({ value: status, label: t(customerStatusLabels[status]) }))}
            />
            <FocusFirstError />
            <div className="mt-2 flex justify-end gap-3">
              <Button variant="secondary" disabled={isSubmitting} onClick={onClose}>
                {t("Cancel")}
              </Button>
              <Button type="submit" loading={isSubmitting}>
                {t("Save")}
              </Button>
            </div>
          </Form>
        </Modal>
      )}
    </Formik>
  );
}
