import { z } from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must include an uppercase letter")
  .regex(/[a-z]/, "Password must include a lowercase letter")
  .regex(/[0-9]/, "Password must include a number");

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  password: passwordSchema
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
  twoFactorToken: z.string().trim().length(6).optional()
});

export const emailSchema = z.object({
  email: z.string().trim().email()
});

export const otpLoginSchema = z.object({
  email: z.string().trim().email(),
  otp: z.string().trim().length(6)
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1)
});

export const twoFactorVerifySchema = z.object({
  token: z.string().trim().length(6)
});

export const ideaCreateSchema = z.object({
  title: z.string().trim().min(3).max(120),
  description: z.string().trim().min(20).max(3000),
  audience: z.string().trim().min(2).max(500),
  budget: z.string().trim().min(1).max(120),
  location: z.string().trim().min(2).max(120),
  confidentialMode: z.boolean().optional(),
  autoDeleteDays: z.coerce.number().int().min(1).max(365).optional()
});

export const planSchema = z.object({
  plan: z.enum(["starter", "pro", "premium"])
});

export const razorpayVerifySchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1)
});

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(80),
  preferredLanguage: z.enum(["en", "hi", "te"])
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: passwordSchema
});

export const simulationSchema = z.object({
  assumption: z.string().trim().min(4).max(500)
});

export const ideaRefSchema = z.object({
  ideaId: z.string().min(1)
});

export const mentorChatSchema = z.object({
  prompt: z.string().trim().min(2).max(2000)
});

export const paginationSchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).optional(),
  skip: z.coerce.number().int().min(0).optional()
});
