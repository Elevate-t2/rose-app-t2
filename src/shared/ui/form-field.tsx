import type { ReactNode } from "react";
import { Label } from "./label";
import { cn } from "../lib/utils/tailwindcn.utils";

type FormFieldProps = {
  id: string;
  label: string;
  isRequired?: boolean;
  isLabelHidden?: boolean;
  errorMessage?: string;
  children: ReactNode;
};

export function getFieldAriaProps(id: string, errorMessage?: string) {
  return {
    "aria-invalid": Boolean(errorMessage),
    "aria-describedby": errorMessage ? `${id}-error` : undefined,
  };
}

export function FormField({
  id,
  label,
  isRequired,
  isLabelHidden,
  errorMessage,
  children,
}: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className={cn("text-xs", isLabelHidden && "sr-only")}>
        {label}
        {isRequired && <span className="text-destructive"> *</span>}
      </Label>
      {children}
      {errorMessage && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {errorMessage}
        </p>
      )}
    </div>
  );
}