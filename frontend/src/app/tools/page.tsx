"use client";

import { FormEvent, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Protected } from "@/components/Protected";
import { api } from "@/lib/api";
import { CREDIT_COST } from "@/lib/plans";
import { useAppStore } from "@/lib/store";

export default function ToolsPage() {
  const { token, ideas } = useAppStore();
  const [ideaId, setIdeaId] = useState(ideas[0]?._id ?? "");
  const [assumption, setAssumption] = useState("What if we launch with annual pricing only?");
  const [prompt, setPrompt] = useState("What should be my next 30-day GTM plan?");
  const [status, setStatus] = useState("");

  const invoke = async (task: () => Promise<unknown>) => {
    setStatus("Running...");
    try {
      const res = await task();
      setStatus(JSON.stringify(res, null, 2));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Operation failed");
    }
  };

  const onAskMentor = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    await invoke(() => api.mentorChat(token, prompt));
  };

  return (
    <Protected>
      <AppShell>
        <main className="page">
          <h1>Advanced Tools</h1>
          <p className="muted">What-if simulation, pitch generation, business plan PDF, mentor chat, and funding intelligence.</p>

          <div className="tools-grid" style={{ marginTop: 14 }}>
            <article className="panel tool-card">
              <h3>What-If Simulation ({CREDIT_COST.simulation} credits)</h3>
              <input value={assumption} onChange={(e) => setAssumption(e.target.value)} />
              <button className="primary" style={{ marginTop: 10 }} onClick={() => token && invoke(() => api.simulate(token, assumption))}>Run simulation</button>
            </article>

            <article className="panel tool-card">
              <h3>Pitch Deck Generator ({CREDIT_COST.pitch} credits)</h3>
              <input value={ideaId} onChange={(e) => setIdeaId(e.target.value)} placeholder="Idea ID" />
              <button className="primary" style={{ marginTop: 10 }} onClick={() => token && invoke(() => api.pitch(token, ideaId))}>Generate PPT</button>
            </article>

            <article className="panel tool-card">
              <h3>Business Plan ({CREDIT_COST.plan} credits)</h3>
              <input value={ideaId} onChange={(e) => setIdeaId(e.target.value)} placeholder="Idea ID" />
              <button className="primary" style={{ marginTop: 10 }} onClick={() => token && invoke(() => api.businessPlan(token, ideaId))}>Generate PDF</button>
            </article>

            <article className="panel tool-card">
              <h3>AI Mentor Chat</h3>
              <form onSubmit={onAskMentor}>
                <textarea rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                <button className="primary" style={{ marginTop: 10 }} type="submit">Ask Mentor</button>
              </form>
            </article>
          </div>

          <pre className="panel" style={{ marginTop: 14, padding: 14, whiteSpace: "pre-wrap" }}>{status}</pre>
        </main>
      </AppShell>
    </Protected>
  );
}
