"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Protected } from "@/components/Protected";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

export default function AdminPage() {
  const { token, user } = useAppStore();
  const [stats, setStats] = useState<null | { users: number; paidUsers: number; revenueInPaise: number; aiAnalyses: number; refunds: number; fraudAlerts: number }>(null);
  const [users, setUsers] = useState<Array<{ _id: string; name: string; email: string; role: string; plan: string; credits: number; createdAt: string }>>([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const run = async () => {
      if (!token || user?.role !== "admin") return;
      try {
        const [statsRes, usersRes] = await Promise.all([api.adminStats(token), api.adminUsers(token)]);
        setStats(statsRes);
        setUsers(usersRes);
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Failed to load admin data");
      }
    };

    void run();
  }, [token, user?.role]);

  if (user?.role !== "admin") {
    return (
      <Protected>
        <AppShell>
          <main className="page">
            <h1>Admin Dashboard</h1>
            <p className="muted">Admin role required.</p>
          </main>
        </AppShell>
      </Protected>
    );
  }

  return (
    <Protected>
      <AppShell>
        <main className="page">
          <h1>Admin Command Center</h1>
          <p className="muted">Users, revenue, AI usage, fraud alerts, and refund operations.</p>

          {stats && (
            <div className="grid-3" style={{ marginTop: 14 }}>
              <article className="panel metric-card"><h3>Total Users</h3><strong>{stats.users}</strong></article>
              <article className="panel metric-card"><h3>Paid Users</h3><strong>{stats.paidUsers}</strong></article>
              <article className="panel metric-card"><h3>Revenue</h3><strong>₹{(stats.revenueInPaise / 100).toLocaleString()}</strong></article>
              <article className="panel metric-card"><h3>AI Analyses</h3><strong>{stats.aiAnalyses}</strong></article>
              <article className="panel metric-card"><h3>Refunds</h3><strong>{stats.refunds}</strong></article>
              <article className="panel metric-card"><h3>Fraud Alerts</h3><strong>{stats.fraudAlerts}</strong></article>
            </div>
          )}

          <section className="panel" style={{ padding: 14, marginTop: 14 }}>
            <h3>User Registry</h3>
            <div style={{ display: "grid", gap: 10 }}>
              {users.map((item) => (
                <article key={item._id} className="idea-item" style={{ border: "1px solid rgba(123,160,229,0.2)", borderRadius: 12 }}>
                  <div>
                    <strong>{item.name}</strong>
                    <p className="muted">{item.email}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p>{item.role} • {item.plan}</p>
                    <p className="muted">Credits: {item.credits}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <p className="muted">{status}</p>
        </main>
      </AppShell>
    </Protected>
  );
}
