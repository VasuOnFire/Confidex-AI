"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { Protected } from "@/components/Protected";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

export default function NewIdeaPage() {
  const router = useRouter();
  const { token } = useAppStore();

  const [title, setTitle] = useState("AI-native logistics optimization");
  const [description, setDescription] = useState("We build an AI assistant for SME logistics teams to reduce failed deliveries and increase route utilization via dynamic planning.");
  const [audience, setAudience] = useState("SME e-commerce and D2C operations teams");
  const [budget, setBudget] = useState("₹20L for 12 months runway");
  const [location, setLocation] = useState("Hyderabad, India");
  const [confidentialMode, setConfidentialMode] = useState(true);
  const [autoDeleteDays, setAutoDeleteDays] = useState(30);
  const [status, setStatus] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setStatus("Submitting idea to multi-agent pipeline...");

    try {
      const result = await api.createIdea(token, {
        title,
        description,
        audience,
        budget,
        location,
        confidentialMode,
        autoDeleteDays
      });

      setStatus("Idea submitted. Launching analysis report...");
      router.push(`/reports/${result.ideaId}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed to submit idea");
    }
  };

  return (
    <Protected>
      <AppShell>
        <main className="page">
          <form className="panel form-card" onSubmit={submit}>
            <h1>Idea Submission</h1>
            <p className="muted">Minimal and secure input flow. Payload is encrypted before persistence.</p>

            <div className="form-grid" style={{ marginTop: 12 }}>
              <label className="full">
                Startup Title
                <input value={title} onChange={(e) => setTitle(e.target.value)} required />
              </label>

              <label className="full">
                Description
                <textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} required />
              </label>

              <label>
                Target Audience
                <input value={audience} onChange={(e) => setAudience(e.target.value)} required />
              </label>

              <label>
                Budget
                <input value={budget} onChange={(e) => setBudget(e.target.value)} required />
              </label>

              <label>
                Location
                <input value={location} onChange={(e) => setLocation(e.target.value)} required />
              </label>

              <label>
                Auto-delete (days)
                <input type="number" min={1} max={365} value={autoDeleteDays} onChange={(e) => setAutoDeleteDays(Number(e.target.value))} />
              </label>

              <label className="full" style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={confidentialMode}
                  onChange={(e) => setConfidentialMode(e.target.checked)}
                  style={{ width: "auto" }}
                />
                Enable confidential mode
              </label>
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
              <button className="primary" type="submit">Analyze Idea</button>
            </div>

            <small className="muted">{status}</small>
          </form>
        </main>
      </AppShell>
    </Protected>
  );
}
