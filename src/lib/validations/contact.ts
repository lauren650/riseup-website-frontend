import { z } from "zod";
import { CONTACT_TOPICS } from "@/lib/contact-topics";

const topicValues = CONTACT_TOPICS.map((topic) => topic.value) as [
  (typeof CONTACT_TOPICS)[number]["value"],
  ...(typeof CONTACT_TOPICS)[number]["value"][],
];

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  topic: z.enum(topicValues, {
    error: "Please tell us what you need help with",
  }),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  recaptchaToken: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
