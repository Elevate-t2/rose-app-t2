"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { useEffect } from "react";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

import { mapProfileToFormValues } from "../utils/map-profile";
import { useProfile, useUpdateProfile } from "../hooks/use-profile";
import { profileSchema, type ProfileFormValues } from "../schemas/profile.schema";
import { ProfileImageUpload } from "./profile-image-upload";
import { LoaderCircle } from "lucide-react";

const fieldClassName =
  "h-9 w-full rounded-md border border-border-muted bg-bg-plain px-3 text-xs text-text-plain shadow-xs outline-none transition-colors placeholder:text-text-muted hover:border-border-default focus:border-border-primary focus:ring-2 focus:ring-border-primary/20";

export function ProfileForm() {
  const t = useTranslations("account.profile");
  const { data, isLoading, isError, error } = useProfile();
  const updateMutation = useUpdateProfile();
  const user = data?.payload.user;

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { firstName: "", lastName: "", phone: "" },
  });

  useEffect(() => {
    if (user) reset(mapProfileToFormValues(user));
  }, [user, reset]);

  const onSubmit = (values: ProfileFormValues) => {
    updateMutation.mutate({
      firstName: values.firstName,
      lastName: values.lastName,
      phone: values.phone || "",
    });
  };

  if (isLoading) {
    return <p className=" text-text-soft flex items-center justify-center   "> <LoaderCircle className="animate-spin" /> </p>;
  }

  if (isError) {
    return (
      <p className="text-sm text-text-danger" role="alert">
        {error.message || "Failed to load profile"}
      </p>
    );
  }

  if (!user) return null;

  const genderLabel = user.gender === "MALE" ? "Male" : "Female";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ProfileImageUpload photo={user.photo} />

      <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
        <label className="block min-w-0">
          <span className="mb-1 block text-base font-medium text-text-plain">
            {t("firstName")}
          </span>
          <input
            {...register("firstName")}
            aria-invalid={Boolean(errors.firstName)}
            className={`${fieldClassName}  text-[14px] ` }
          />
          {errors.firstName && (
            <span className="mt-1 block text-base text-text-danger" role="alert">
              {errors.firstName.message}
            </span>
          )}
        </label>

        <label className="block min-w-0">
          <span className="mb-1 block text-base font-medium text-text-plain">
            {t("lastName")}
          </span>
          <input
            {...register("lastName")}
            aria-invalid={Boolean(errors.lastName)}
         className={`${fieldClassName}  text-[14px] ` }
          />
          {errors.lastName && (
            <span className="mt-1 block text-base text-text-danger" role="alert">
              {errors.lastName.message}
            </span>
          )}
        </label>

        <label className="block min-w-0 sm:col-span-2">
          <span className="mb-1 block text-base font-medium text-text-plain">{t("email")}</span>
          <input
            value={user.email}
            readOnly
            aria-readonly="true"
            className={`${fieldClassName} text-[14px] cursor-not-allowed`}
          />
        </label>

        <label className="block min-w-0 sm:col-span-2">
          <span className="mb-1 block text-base font-medium text-text-plain">{t("phone")}</span>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <Input
                type="phone"
                defaultCountry="EG"
                value={field.value ?? ""}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
                aria-invalid={Boolean(errors.phone)}
                className="h-9 rounded-md border-border-muted text-[14px] focus-within:border-border-primary focus-within:ring-border-primary/20"
              />
            )}
          />
          {errors.phone && (
            <span className="mt-1 block text-base text-text-danger" role="alert">
              {errors.phone.message}
            </span>
          )}
        </label>

        <label className="block min-w-0 sm:col-span-2">
          <span className="mb-1 block text-base font-medium text-text-muted">{t("gender")}</span>
          <input
            value={genderLabel}
            readOnly
            aria-readonly="true"
            className={`${fieldClassName} text-[14px] cursor-not-allowed border-transparent bg-bg-[rgb(244,244,245)] text-text-muted`}
          />
        </label>
      </div>

      <div className="flex items-center justify-between pt-4">
        <span className="text-base font-medium text-text-danger">{t("delete")}</span>
        <Button
          type="submit"
          loading={updateMutation.isPending}
          className="h-9 min-w-28 rounded-md py-3.5 px-4  text-xs"
        >
          {updateMutation.isPending ? "Saving..." : t("save")}
        </Button>
      </div>

      {updateMutation.isError && (
        <p className="text-xs text-text-danger" role="alert">
          {updateMutation.error.message}
        </p>
      )}
    </form>
  );
}
