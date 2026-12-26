// src/shared/hooks/use-resource-mutation.ts
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ActionResult } from "@/shared/lib/types/action-result";

type ResourceMutationOptions<Variables> = {
  action: (variables: Variables) => Promise<ActionResult>;
  queryKey: readonly unknown[];
  successMessage: string;
  fallbackErrorMessage: string;
  onSuccess?: () => void;
};

export function useResourceMutation<Variables>({
  action,
  queryKey,
  successMessage,
  fallbackErrorMessage,
  onSuccess,
}: ResourceMutationOptions<Variables>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: action,
    onSuccess: (result) => {
      if (!result.isSuccess) {
        toast.error(result.apiMessage ?? fallbackErrorMessage);
        return;
      }
      toast.success(successMessage);
      queryClient.invalidateQueries({ queryKey });
      onSuccess?.();
    },
    onError: () => toast.error(fallbackErrorMessage),
  });
}