"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

export default function AuthPage() {
  const router = useRouter();
  const { setToken, setUser } = useAppStore();
  const [mode, setMode] = useState<"login" | "register" | "otp">("login");
  const [status, setStatus] = useState<string>("");

  const [name, setName] = useState("Founder");
  const [email, setEmail] = useState("founder@startup.com");
  const [password, setPassword] = useState("SecurePass123");
  const [otp, setOtp] = useState("");
  const [twoFactorToken, setTwoFactorToken] = useState("");

  const loginAndBoot = async (accessToken: string) => {
    setToken(accessToken);
    const me = await api.me(accessToken);
    setUser(me);
    router.push("/dashboard");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("Working...");

    try {
      if (mode === "register") {
        await api.register({ name, email, password });
        setMode("login");
        setStatus("Registered. Please login.");
        return;
      }

      if (mode === "otp") {
        const tokens = await api.otpLogin({ email, otp });
        await loginAndBoot(tokens.accessToken);
        return;
      }

      const tokens = await api.login({ email, password, twoFactorToken: twoFactorToken || undefined });
      await loginAndBoot(tokens.accessToken);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Authentication failed");
    }
  };

  return (
    <main className="auth-wrap">
      <form className="auth-card panel" onSubmit={submit}>
        <h1>Confidex AI Access</h1>
        <p className="muted">Secure login with email/password, OTP, Google-ready endpoint, and optional 2FA.</p>

        <div className="grid-3">
          <button type="button" className={mode === "login" ? "primary" : "ghost"} onClick={() => setMode("login")}>Email Login</button>
          <button type="button" className={mode === "register" ? "primary" : "ghost"} onClick={() => setMode("register")}>Register</button>
          <button type="button" className={mode === "otp" ? "primary" : "ghost"} onClick={() => setMode("otp")}>OTP Login</button>
        </div>

        {mode === "register" && (
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
        )}

        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        {mode !== "otp" && (
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>
        )}

        {mode === "login" && (
          <label>
            2FA Token (optional)
            <input value={twoFactorToken} onChange={(e) => setTwoFactorToken(e.target.value)} placeholder="Enter if 2FA enabled" />
          </label>
        )}

        {mode === "otp" && (
          <>
            <div className="grid-2">
              <button
                type="button"
                className="ghost"
                onClick={async () => {
                  const res = await api.requestOtp(email);
                  setStatus(res.devOtp ? `OTP generated (dev): ${res.devOtp}` : "OTP sent to your email.");
                }}
              >
                Request OTP
              </button>
              <button type="button" className="ghost" onClick={() => setStatus("Google login endpoint is ready in backend for OAuth callback wiring.")}>Google Login</button>
            </div>

            <label>
              OTP
              <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit OTP" />
            </label>
          </>
        )}

        <button className="primary" type="submit">Continue</button>
        <small className="muted">{status}</small>
      </form>
    </main>
  );
}
