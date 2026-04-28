import type { Idea, Report } from "./types";
import type { AuthState } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

const request = async <T>(path: string, options: RequestInit = {}, token?: string | null): Promise<T> => {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {})
    },
    cache: "no-store"
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message ?? "Request failed");
  }

  return data as T;
};

export const api = {
  health: () => request<{ ok: boolean; service: string }>("/health"),
  register: (payload: { name: string; email: string; password: string }) =>
    request<{ userId: string; email: string }>("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload: { email: string; password: string; twoFactorToken?: string }) =>
    request<{ accessToken: string; refreshToken: string }>("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  requestOtp: (email: string) => request<{ success: boolean; devOtp?: string }>("/auth/otp/request", { method: "POST", body: JSON.stringify({ email }) }),
  otpLogin: (payload: { email: string; otp: string }) =>
    request<{ accessToken: string; refreshToken: string }>("/auth/otp/login", { method: "POST", body: JSON.stringify(payload) }),
  me: (token: string) => request<NonNullable<AuthState["user"]>>("/users/me", {}, token),
  listIdeas: (token: string) => request<Idea[]>("/ideas", {}, token),
  createIdea: (token: string, payload: Record<string, unknown>) => request<{ ideaId: string; status: string }>("/ideas", { method: "POST", body: JSON.stringify(payload) }, token),
  getReport: (token: string, ideaId: string) => request<Report>(`/ideas/${ideaId}/report`, {}, token),
  simulate: (token: string, assumption: string) => request<{ recalculatedScore: number; impact: string }>("/tools/simulate", { method: "POST", body: JSON.stringify({ assumption }) }, token),
  pitch: (token: string, ideaId: string) => request<{ fileUrl: string; note: string }>("/tools/pitch", { method: "POST", body: JSON.stringify({ ideaId }) }, token),
  businessPlan: (token: string, ideaId: string) => request<{ fileUrl: string; note: string }>("/tools/business-plan", { method: "POST", body: JSON.stringify({ ideaId }) }, token),
  mentorChat: (token: string, prompt: string) => request<{ response: string }>("/tools/mentor-chat", { method: "POST", body: JSON.stringify({ prompt }) }, token),
  stripeCheckout: (token: string, plan: "starter" | "pro" | "premium") =>
    request<{ checkoutUrl: string; sessionId: string }>("/billing/stripe/checkout", { method: "POST", body: JSON.stringify({ plan }) }, token),
  razorpayOrder: (token: string, plan: "starter" | "pro" | "premium") =>
    request<{ id: string; amount: number; currency: string }>("/billing/razorpay/order", { method: "POST", body: JSON.stringify({ plan }) }, token),
  updateProfile: (token: string, payload: { name: string; preferredLanguage: "en" | "hi" | "te" }) =>
    request<NonNullable<AuthState["user"]>>("/users/profile", { method: "PATCH", body: JSON.stringify(payload) }, token),
  init2FA: (token: string) =>
    request<{ secret: string; otpauth: string }>("/auth/2fa/init", { method: "POST" }, token),
  verify2FA: (token: string, otpToken: string) =>
    request<{ success: boolean }>("/auth/2fa/verify", { method: "POST", body: JSON.stringify({ token: otpToken }) }, token),
  disable2FA: (token: string, otpToken: string) =>
    request<{ success: boolean }>("/auth/2fa/disable", { method: "POST", body: JSON.stringify({ token: otpToken }) }, token),
  changePassword: (token: string, payload: { currentPassword: string; newPassword: string }) =>
    request<{ success: boolean }>("/users/password", { method: "POST", body: JSON.stringify(payload) }, token),
  deleteAccount: (token: string) => request<{ success: boolean }>("/users/account", { method: "DELETE" }, token),
  adminStats: (token: string) => request<{ users: number; paidUsers: number; revenueInPaise: number; aiAnalyses: number; refunds: number; fraudAlerts: number }>("/admin/stats", {}, token),
  adminUsers: (token: string) => request<Array<{ _id: string; name: string; email: string; role: string; plan: string; credits: number; createdAt: string }>>("/admin/users", {}, token)
};
