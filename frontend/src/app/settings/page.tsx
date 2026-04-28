"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Protected } from "@/components/Protected";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

export default function SettingsPage() {
  const router = useRouter();
  const { token, user, setUser, language, logout } = useAppStore();
  const [name, setName] = useState(user?.name ?? "");
  const [otpToken, setOtpToken] = useState("");
  const [currentPassword, setCurrentPassword] = useState("SecurePass123");
  const [newPassword, setNewPassword] = useState("SecurePass456");
  const [status, setStatus] = useState("");

  const run = async (task: () => Promise<unknown>) => {
    setStatus("Saving...");
    try {
      const result = await task();
      setStatus(typeof result === "string" ? result : "Saved");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed");
    }
  };

  const onProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !user) return;

    await run(async () => {
      const next = await api.updateProfile(token, { name, preferredLanguage: language });
      setUser(next);
      return "Profile updated";
    });
  };

  return (
    <Protected>
      <AppShell>
        <main className="page">
          <h1>Profile & Security</h1>

          <div className="grid-2" style={{ marginTop: 14 }}>
            <form className="panel" style={{ padding: 18, display: "grid", gap: 10 }} onSubmit={onProfile}>
              <h3>Profile</h3>
              <label>
                Name
                <input value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <LanguageSwitcher />
              <button className="primary" type="submit">Save profile</button>
            </form>

            <form
              className="panel"
              style={{ padding: 18, display: "grid", gap: 10 }}
              onSubmit={async (e) => {
                e.preventDefault();
                if (!token) return;
                await run(() => api.changePassword(token, { currentPassword, newPassword }));
              }}
            >
              <h3>Password</h3>
              <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Current password" />
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password" />
              <button className="primary" type="submit">Change password</button>
            </form>

            <div className="panel" style={{ padding: 18, display: "grid", gap: 10 }}>
              <h3>Two-Factor Authentication</h3>
              <input value={otpToken} onChange={(e) => setOtpToken(e.target.value)} placeholder="Authenticator token" />
              <div style={{ display: "flex", gap: 8 }}>
                <button className="ghost" onClick={() => token && run(async () => JSON.stringify(await api.init2FA(token), null, 2))}>Init 2FA</button>
                <button className="primary" onClick={() => token && run(() => api.verify2FA(token, otpToken))}>Enable</button>
                <button className="ghost" onClick={() => token && run(() => api.disable2FA(token, otpToken))}>Disable</button>
              </div>
            </div>

            <div className="panel" style={{ padding: 18, display: "grid", gap: 10 }}>
              <h3>Delete Account</h3>
              <p className="muted">Permanently deletes account, ideas, reports, and payment records.</p>
              <button
                className="ghost danger"
                onClick={async () => {
                  if (!token) return;
                  await run(async () => {
                    await api.deleteAccount(token);
                    logout();
                    router.push("/auth");
                    return "Account deleted";
                  });
                }}
              >
                Delete account
              </button>
            </div>
          </div>

          <p className="muted" style={{ marginTop: 14 }}>{status}</p>
        </main>
      </AppShell>
    </Protected>
  );
}
