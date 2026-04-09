import type { ReactNode } from "react";
import { FieldError } from "react-hook-form";

type FormFieldProps = {
  label: string;
  error?: FieldError;
  children: ReactNode;
  hint?: string;
};

export function FormField({ label, error, children, hint }: FormFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium leading-6 text-foreground break-words">{label}</span>
      {children}
      {error ? (
        <span className="text-sm leading-6 text-destructive break-words">{error.message}</span>
      ) : hint ? (
        <span className="text-xs leading-5 text-muted-foreground break-words">{hint}</span>
      ) : null}
    </label>
  );
}
