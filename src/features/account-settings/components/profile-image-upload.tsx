"use client";

import { CloudUpload, UserRound } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { useProfile, useUploadProfileImage, useUpdateProfile } from "../hooks/use-profile";

interface Props {
  photo: string | null;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_FILES = {
  jpg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
} as const;

export function ProfileImageUpload({ photo }: Props) {
  const t = useTranslations("account.profile");
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const { data } = useProfile();
  const uploadMutation = useUploadProfileImage();
  const updateMutation = useUpdateProfile();
  const currentPhoto = preview || photo;

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    const extension = file.name.split(".").pop()?.toLowerCase();
    const expectedMime = extension && ALLOWED_FILES[extension as keyof typeof ALLOWED_FILES];
    if (!expectedMime || file.type !== expectedMime) {
      setError(t("avatarInvalidType"));
      event.target.value = "";
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError(t("avatarTooLargeForAction"));
      event.target.value = "";
      return;
    }

    try {
      const photoUrl = await uploadMutation.mutateAsync(file);

      await updateMutation.mutateAsync({
        firstName: data?.payload.user.firstName,
        lastName: data?.payload.user.lastName,
        phone: data?.payload.user.phone ?? "",
        photo: photoUrl,
      });

      setPreview(null);
    } catch (uploadError) {
      setError(t("avatarUploadFailed"));
    } finally {
      event.target.value = "";
    }
  }

  const photoSource = currentPhoto
    ? currentPhoto.startsWith("http://") || currentPhoto.startsWith("https://")
      ? currentPhoto
      : `${(process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "")}${currentPhoto.startsWith("/") ? currentPhoto : `/${currentPhoto}`}`
    : null;
  const isUploading = uploadMutation.isPending || updateMutation.isPending;

  return (
    <div className="flex items-center gap-4">
      <div className="relative size-16 shrink-0">
        <div className="flex size-full items-center justify-center overflow-hidden rounded-full bg-bg-muted text-text-muted">
          {photoSource ? (
            <Image
              src={photoSource}
              alt={t("photoAlt")}
              width={64}
              height={64}
              className="size-full object-cover cursor-pointer"
              unoptimized
            />
          ) : (
            <UserRound className="size-8" aria-hidden="true" />
          )}
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          aria-label={t("uploadPhoto")}
          className="absolute -inset-e-1 bottom-0 flex size-6 items-center justify-center rounded-full border border-border-muted bg-bg-plain text-text-plain shadow-xs transition-colors hover:bg-bg-muted disabled:cursor-wait disabled:opacity-60"
        >
          <CloudUpload className="size-3.5" aria-hidden="true" />
        </button>

        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.png,.gif"
          onChange={handleFileChange}
          disabled={isUploading}
          className="hidden"
        />
      </div>

      <div className="min-w-0 space-y-1">
        <h2 className="text-xl font-semibold text-text-plain">{t("uploadPhoto")}</h2>
        <p className="text-[16px] leading-relaxed text-text-soft">{t("uploadHintForAction")}</p>
        {isUploading && (
          <p className="text-[10px] text-text-soft" role="status">
            {t("avatarUploading")}
          </p>
        )}
        {error && (
          <p className="text-[10px] text-text-danger" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
