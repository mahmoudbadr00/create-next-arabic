"use client";

import { useField } from "formik";

import { controlStyles } from "@/components/constants/controlStyles";
import FieldShell from "./FieldShell";

interface SelectFieldProps {
  name: string;
  label: string;
  options: readonly { value: string; label: string }[];
  required?: boolean;
}

export default function SelectField({ name, label, options, required }: SelectFieldProps) {
  const [field, { touched, error }] = useField<string>(name);
  const message = touched ? error : undefined;

  return (
    <FieldShell id={name} label={label} required={required} error={message}>
      <select
        {...field}
        id={name}
        aria-required={required}
        aria-invalid={message ? true : undefined}
        aria-describedby={message ? `${name}-error` : undefined}
        className={controlStyles}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
