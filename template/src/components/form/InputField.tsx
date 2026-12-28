"use client";

import type { InputHTMLAttributes } from "react";
import { useField } from "formik";
import clsx from "clsx";

import { controlStyles } from "@/components/constants/controlStyles";
import FieldShell from "./FieldShell";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
}

/** A text input bound to Formik. Give phones, emails and codes `dir="ltr"`. */
export default function InputField({ name, label, required, dir, className, ...props }: InputFieldProps) {
  const [field, { touched, error }] = useField<string>(name);
  const message = touched ? error : undefined;

  return (
    <FieldShell id={name} label={label} required={required} error={message}>
      <input
        {...props}
        {...field}
        id={name}
        dir={dir}
        aria-required={required}
        aria-invalid={message ? true : undefined}
        aria-describedby={message ? `${name}-error` : undefined}
        // Left-to-right content still lines up with the Arabic label above it.
        className={clsx(controlStyles, dir === "ltr" && "rtl:text-right", className)}
      />
    </FieldShell>
  );
}
