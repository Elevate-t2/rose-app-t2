"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { useChangePassword } from "../hooks/use-change-password";
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "../schemas/change-password.schema";

const fields = [
  ["currentPassword", "oldPassword"],
  ["newPassword", "newPassword"],
  ["confirmPassword", "confirmPassword"],
] as const;

export function ChangePasswordForm() {
  const t = useTranslations("account.changePassword");
  const validation = useTranslations("account.validation");
  const mutation = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: ChangePasswordFormValues) => {
    mutation.mutate(values, { onSuccess: () => reset() });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {fields.map(([name, label]) => {
        const error = errors[name]?.message;

        return (
          <Input
            key={name}
            type="password"
            label={t(label)}
            autoComplete={name === "currentPassword" ? "current-password" : "new-password"}
            {...register(name)}
            error={error ? validation(error) : undefined}
          />
        );
      })}

      <div className="flex justify-end pt-2">
        <Button
          type="submit"
          loading={mutation.isPending}
          className="h-9 min-w-28 rounded-md px-5 text-xs"
        >
          {t("submit")}
        </Button>
      </div>
    </form>
  );
}
