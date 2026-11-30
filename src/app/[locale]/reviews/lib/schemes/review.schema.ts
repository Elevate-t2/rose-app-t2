import { z } from "zod";

// The API accepts a whole number from 1 to 5 (Swagger: POST /api/reviews).
const MIN_RATING = 1;
const MAX_RATING = 5;

export const reviewSchema = z.object({
  rating: z.number().int().min(MIN_RATING, "ratingRequired").max(MAX_RATING, "ratingRequired"),
  headline: z.string().trim().min(1, "required"),
  content: z.string().trim().min(1, "required"),
});

export type ReviewFields = z.infer<typeof reviewSchema>;
