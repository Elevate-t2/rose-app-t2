import { isValidPhoneNumber } from "react-phone-number-input";
import { z } from "zod";

export const profileSchema = z.object({
  firstName: z.string().trim().min(2, "firstNameTooShort").max(50, "firstNameTooLong"),

  lastName: z.string().trim().min(2, "lastNameTooShort").max(50, "lastNameTooLong"),
  phone: z
    .string()
    .optional()
    .refine((value) => !value || isValidPhoneNumber(value), {
      error: "invalidPhone",
    }),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
