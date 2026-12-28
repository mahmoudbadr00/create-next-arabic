import type { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

import { buttonVariants } from "@/components/constants/controlStyles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants;
  /** Blocks a second click while the first is at work. */
  loading?: boolean;
}

export function Button({ variant = "primary", loading = false, className, disabled, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={clsx(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 font-medium",
        "hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50",
        buttonVariants[variant],
        className,
      )}
      {...props}
    />
  );
}
