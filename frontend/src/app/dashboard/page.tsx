"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Protected } from "@/components/Protected";
import { api } from "@/lib/api";
import { getSocket } from "@/lib/socket";
import { t } from "@/lib/i18n";
import { useAppStore } from "@/lib/store";
import { PLAN_DETAILS } from "@/lib/plans";

export default function DashboardPage() {
  const { token, user, language, ideas, setIdeas, setProgress, progress } = useAppStore();
  const [error, setError] = useState("");

  useEffect(() => {
    const run = async () => {
      if (!token) return;
      try {
        const list = await api.listIdeas(token);
        setIdeas(list);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load ideas");
      }
    };

    void run();
  }, [setIdeas, token]);

  useEffect(() => {
    if (!user) return;
    const socket = getSocket(user._id);

    socket.on("analysis:progress", (payload: { ideaId: string; progress: number; stage: string }) => {
      setProgress({ ideaId: payload.ideaId, value: payload.progress, stage: payload.stage });
    });

    socket.on("analysis:complete", async () => {
      if (!token) return;
      const list = await api.listIdeas(token);
      setIdeas(list);
    });

    return () => {
      socket.off("analysis:progress");
      socket.off("analysis:complete");
    };
  }, [setIdeas, setProgress, token, user]);

  const currentPlan = user ? PLAN_DETAILS[user.plan] : PLAN_DETAILS.free;
  const analyzingCount = useMemo(() => ideas.filter((i) => i.status === "analyzing").length, [ideas]);

  return (
    <Protected>
      <AppShell>
        <section className="page">
          <header className="dashboard-head">
            <div>
              <h1>{t(language, "dashboard")}</h1>
              <p className="muted">{t(language, "tagline")}</p>
            </div>
            <LanguageSwitcher />
          </header>

          <div className="grid-3">
            <article className="panel metric-card">
              <h3>Credits</h3>
              <strong>{user?.plan === "premium" ? "Unlimited" : user?.credits ?? 0}</strong>
              <p className="muted">Analysis uses 10 credits</p>
            </article>
            <article className="panel metric-card">
              <h3>Plan</h3>
              <strong>{currentPlan.name}</strong>
              <p className="muted">{currentPlan.price}</p>
            </article>
            <article className="panel metric-card">
              <h3>Live Agent Runs</h3>
              <strong>{analyzingCount}</strong>
              <p className="muted">{progress ? `${progress.value}% - ${progress.stage}` : "No active analysis"}</p>
            </article>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            <Link href="/ideas/new" className="primary">{t(language, "submitIdea")}</Link>
            <Link href="/tools" className="ghost">Advanced Tools</Link>
            <Link href="/pricing" className="ghost">Upgrade Plan</Link>
          </div>

          <section className="idea-list">
            {ideas.map((idea) => (
              <article key={idea._id} className="panel idea-item">
                <div>
                  <strong>{idea.title}</strong>
                  <p className="muted">{idea.confidentialMode ? "Confidential mode" : "Standard mode"} • {new Date(idea.createdAt).toLocaleString()}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p>{idea.status}</p>
                  <Link href={`/reports/${idea._id}`} className="ghost">Open report</Link>
                </div>
              </article>
            ))}
          </section>

          {error && <p style={{ color: "#ff9898" }}>{error}</p>}
          <footer className="disclaimer">{t(language, "advisory")}</footer>
        </section>
      </AppShell>
    </Protected>
  );
}
