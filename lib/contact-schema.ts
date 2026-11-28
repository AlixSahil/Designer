import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email"),
  projectType: z.string().min(1, "Pick a project type"),
  budget: z.string().optional(),
  message: z.string().trim().min(20, "A few more details, please (20+ characters)").max(5000),
  /** Honeypot: must stay empty. */
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
