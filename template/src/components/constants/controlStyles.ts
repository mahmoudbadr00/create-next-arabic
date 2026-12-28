/** The look shared by every text input and select. */
export const controlStyles =
  "h-11 w-full rounded-md border border-outline bg-surface px-3 text-ink placeholder:text-muted aria-invalid:border-danger";

export const buttonVariants = {
  primary: "bg-brand text-brand-ink",
  secondary: "border border-outline bg-surface text-ink",
  danger: "bg-danger text-danger-ink",
} as const;
