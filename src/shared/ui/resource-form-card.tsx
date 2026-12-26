// src/shared/ui/resource-form-card.tsx
import type { FormEventHandler, ReactNode } from "react";
import { Button } from "./button";

type ResourceFormCardProps = {
  onSubmit: FormEventHandler<HTMLFormElement>;
  submitLabel: string;
  isSubmitDisabled: boolean;
  children: ReactNode;
};

export function ResourceFormCard({ onSubmit, submitLabel, isSubmitDisabled, children }: ResourceFormCardProps) {
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl bg-background p-4 shadow-sm sm:p-6">
      <div className="flex min-h-72 w-full flex-col gap-4 lg:w-[70%]">
        {children}
        <Button type="submit" disabled={isSubmitDisabled} className="mt-auto h-10 w-full ">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}