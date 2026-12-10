import { z } from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "required"),
    newPassword: z
      .string()
      .min(8, "passwordTooShort")
      .regex(/[A-Z]/, "passwordNeedsUppercase")
      .regex(/[0-9]/, "passwordNeedsNumber")
      .regex(/[^A-Za-z0-9]/, "passwordNeedsSpecial"),
    confirmPassword: z.string().min(1, "required"),
  })
  .superRefine(({ currentPassword, newPassword, confirmPassword }, context) => {
    if (newPassword === currentPassword) {
      context.addIssue({
        code: "custom",
        message: "passwordSameAsOld",
        path: ["newPassword"],
      });
    }

    if (newPassword !== confirmPassword) {
      context.addIssue({
        code: "custom",
        message: "passwordMismatch",
        path: ["confirmPassword"],
      });
    }
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
