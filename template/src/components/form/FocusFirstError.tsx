"use client";

import { useEffect, useRef } from "react";
import { useFormikContext } from "formik";

/** Put it inside a Formik form: a failed submit moves focus to the first field in error. */
export default function FocusFirstError() {
  const { isSubmitting, submitCount } = useFormikContext();
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isSubmitting || submitCount === 0) return;
    marker.current?.closest("form")?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [isSubmitting, submitCount]);

  return <span ref={marker} hidden />;
}
