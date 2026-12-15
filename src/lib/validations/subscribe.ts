import { z } from "zod";
import { filterKnownInterests } from "@/lib/newsletter";

export const subscribeSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Please enter your first name")
    .max(100, "First name is too long")
    .refine((value) => !/https?:\/\//i.test(value), "Please enter your first name"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .max(254, "Email is too long")
    .email("Please enter a valid email"),
  interests: z
    .array(z.string())
    .default([])
    .transform((values) => filterKnownInterests(values)),
  source: z.string().optional(),
});

export type SubscribeFormData = z.infer<typeof subscribeSchema>;
