"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";
import {
  createOccasionAction,
  deleteOccasionAction,
  updateOccasionAction,
  uploadOccasionImageAction,
} from "@/shared/lib/actions/occasions/occasions.actions";
import type {
  OccasionActionResult,
  OccasionErrorCode,
  UpdateOccasionPayload,
} from "@/shared/lib/types/dashboard/occasions";
import type { Occasion } from "@/types/product";
import { occasionsKeys } from "./occasions.keys";

export class OccasionMutationError extends Error {
  readonly code: OccasionErrorCode;
  readonly apiMessage?: string;

  constructor(code: OccasionErrorCode, apiMessage?: string) {
    super(apiMessage || code);
    this.name = "OccasionMutationError";
    this.code = code;
    this.apiMessage = apiMessage;
  }
}

function unwrapResult<T>(result: OccasionActionResult<T>): T {
  if (!result.ok) {
    throw new OccasionMutationError(result.error, result.message);
  }
  return result.data;
}

export function useOccasionErrorMessage() {
  const t = useTranslations("dashboard.occasions.errors");

  return function getErrorMessage(error: unknown): string {
    if (error instanceof OccasionMutationError) {
      if (error.code === "linkedToProducts") {
        return error.apiMessage
          ? `${t("linkedToProducts")} (${error.apiMessage})`
          : t("linkedToProducts");
      }

      if (error.apiMessage) {
        // For validation/badRequest/server errors, preserve the backend message so
        // field-level validation details are visible during debugging and support.
        return error.apiMessage;
      }

      return t(error.code);
    }

    return t("serverError");
  };
}

interface CreateOccasionMutationInput {
  title: string;
  description?: string;
  imageFile: File;
}

interface UpdateOccasionMutationInput {
  id: string;
  title?: string;
  description?: string;
  imageFile?: File;
}

export function useCreateOccasionMutation() {
  const t = useTranslations("dashboard.occasions.messages");
  const getErrorMessage = useOccasionErrorMessage();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({ title, description, imageFile }: CreateOccasionMutationInput): Promise<Occasion> => {
      const formData = new FormData();
      formData.append("image", imageFile);

      const uploaded = unwrapResult(await uploadOccasionImageAction(formData));

      return unwrapResult(
        await createOccasionAction({
          title,
          description,
          image: uploaded.url,
        })
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: occasionsKeys.all });
      toast.success(t("createSuccess"));
      router.push("/dashboard/occasions");
      router.refresh();
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUpdateOccasionMutation() {
  const t = useTranslations("dashboard.occasions.messages");
  const getErrorMessage = useOccasionErrorMessage();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({
      id,
      title,
      description,
      imageFile,
    }: UpdateOccasionMutationInput): Promise<Occasion> => {
      const payload: UpdateOccasionPayload = {};

      if (title !== undefined) {
        payload.title = title;
      }

      if (description !== undefined) {
        payload.description = description;
      }

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);
        const uploaded = unwrapResult(await uploadOccasionImageAction(formData));
        payload.image = uploaded.url;
      }

      return unwrapResult(await updateOccasionAction(id, payload));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: occasionsKeys.all });
      toast.success(t("updateSuccess"));
      router.push("/dashboard/occasions");
      router.refresh();
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useDeleteOccasionMutation() {
  const t = useTranslations("dashboard.occasions.messages");
  const getErrorMessage = useOccasionErrorMessage();
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      unwrapResult(await deleteOccasionAction(id));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: occasionsKeys.all });
      toast.success(t("deleteSuccess"));
      router.refresh();
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
