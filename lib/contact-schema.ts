import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  service: z.enum([
    "website",
    "ai-chatbot",
    "automation",
    "ecommerce",
    "saas",
    "other",
  ]),
  budget: z.enum([
    "under-5k",
    "5k-15k",
    "15k-50k",
    "50k-plus",
    "not-sure",
  ]),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;
