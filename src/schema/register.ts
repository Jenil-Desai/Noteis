import { z } from "zod";

export const registerSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }).max(50, { message: "First name must be at most 50 characters." }),
  lastName: z.string().min(1, { message: "Last name is required." }).max(50, { message: "Last name must be at most 50 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }).max(100, { message: "Password must be at most 100 characters." }),
});

export type registerSchema = z.infer<typeof registerSchema>;
