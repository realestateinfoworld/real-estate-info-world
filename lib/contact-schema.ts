import { z } from "zod";

/** Pages other than /contact that use the form, so the team sees what it is about. */
export const CONTACT_TOPICS = ["ads-management"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

// Contact page message (shared client/server)
export const contactSchema = z.object({
  topic: z.enum(CONTACT_TOPICS).optional(),
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120, "Full name is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(160, "Email is too long"),
  company: z.string().trim().max(160, "Company name is too long").optional(),
  message: z
    .string()
    .trim()
    .min(5, "Please tell us a little more")
    .max(5000, "Message is too long"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
