import { z } from "zod";

export const phoneSchema = z
  .string()
  .min(10, "Enter a valid phone number")
  .max(15, "Phone number is too long");

export const loginSchema = z.object({
  phone: phoneSchema,
});

export const registerSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  phone: phoneSchema,
  agreed: z.boolean().refine((value) => value, "You must accept the agreement"),
});

export const otpSchema = z.object({
  otp: z.string().length(6, "Enter the 6-digit code"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type OtpFormValues = z.infer<typeof otpSchema>;
