import { z } from "zod";

export const subscribeSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Please enter your first name")
    .max(100, "First name is too long")
    .refine((value) => !/https?:\/\//i.test(value), "Please enter your first name"),
  lastName: z
    .string()
    .trim()
    .max(100, "Last name is too long")
    .refine(
      (value) => value === "" || !/https?:\/\//i.test(value),
      "Please enter your last name"
    )
    .optional()
    .transform((value) => (value ? value : undefined)),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .max(254, "Email is too long")
    .email("Please enter a valid email"),
  source: z.string().optional(),
});

export type SubscribeFormData = z.infer<typeof subscribeSchema>;
