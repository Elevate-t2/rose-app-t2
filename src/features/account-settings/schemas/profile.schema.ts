import { isValidPhoneNumber } from "react-phone-number-input";
import { z } from "zod";

// export const profileSchema = z.object({
//   firstName: z.string().trim().min(1, "required"),
//   lastName: z.string().trim().min(1, "required"),
//   phone: z
//     .string()
//     .optional()
//     .refine((value) => !value || isValidPhoneNumber(value), {
//       error: "invalidPhone",
//     }),
//   photo: z.string().nullable().optional(),
// });

// export type ProfileFields = z.infer<typeof profileSchema>;

// import { z } from "zod";

export const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must not exceed 50 characters"),

  lastName: z
    .string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must not exceed 50 characters"),
  phone: z
    .string()
    .optional()
    .refine((value) => !value || isValidPhoneNumber(value), {
      error: "invalidPhone",
    }),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
