"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ProgressNeural } from "@/components/ProgressNeural";
import { Protected } from "@/components/Protected";
import { ScoreOrb } from "@/components/ScoreOrb";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

const tabs = ["overview", "market", "financial", "risks", "execution"] as const;

export default function ReportPage() {
  const params = useParams<{ ideaId: string }>();
  const { token, activeReport, setActiveReport, progress } = useAppStore();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("overview");
  const [status, setStatus] = useState("Loading report...");

  useEffect(() => {
    const run = async () => {
      if (!token || !params.ideaId) return;

      try {
        const report = await api.getReport(token, params.ideaId);
        setActiveReport(report);
        setStatus("");
      } catch (error) {
        const msg = error instanceof Error ? error.message : "Report unavailable";
        setStatus(msg);
        setActiveReport(null);
      }
    };

    void run();
  }, [params.ideaId, setActiveReport, token]);

  const panel = useMemo(() => {
    if (!activeReport) return null;

    if (activeTab === "overview") {
      return (
        <>
          <h2>Executive Overview</h2>
          <p>{activeReport.summary}</p>
          <p className="muted">{activeReport.recommendation}</p>
        </>
      );
    }

    if (activeTab === "market") {
      return renderSection("Market", activeReport.sections.market);
    }

    if (activeTab === "financial") {
      return renderSection("Finance", activeReport.sections.finance);
    }

    if (activeTab === "risks") {
      return renderSection("Risk", activeReport.sections.risk);
    }

    return renderSection("Execution", activeReport.sections.execution);
  }, [activeReport, activeTab]);

  return (
    <Protected>
      <AppShell>
        <main className="page">
          {!activeReport && progress && progress.ideaId === params.ideaId ? (
            <ProgressNeural progress={progress.value} stage={progress.stage} />
          ) : null}

          {!activeReport ? (
            <div className="panel" style={{ padding: 20 }}>
              <h1>Report in Progress</h1>
              <p className="muted">{status || "Analyzing with multiple agents..."}</p>
              <p className="muted">Refresh in a few seconds to fetch the latest report.</p>
            </div>
          ) : (
            <>
              <h1>AI Multi-Agent Report</h1>
              <div className="report-grid">
                <aside className="panel" style={{ padding: 14 }}>
                  <ScoreOrb score={activeReport.overallScore} />
                  <p style={{ textAlign: "center" }}>Funding Score: {activeReport.fundingScore}</p>
                  <div className="tabs">
                    {tabs.map((tab) => (
                      <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>
                        {tab[0].toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </div>
                </aside>

                <article className="panel section-panel">{panel}</article>
              </div>

              <footer className="disclaimer">{activeReport.disclaimer}</footer>
            </>
          )}
        </main>
      </AppShell>
    </Protected>
  );
}

function renderSection(title: string, section: { score: number; highlights: string[]; risks: string[]; recommendation: string }) {
  return (
    <>
      <h2>{title} Intelligence</h2>
      <p>Score: {section.score}</p>
      <p><strong>Highlights:</strong> {section.highlights.join(" ")}</p>
      <p><strong>Risks:</strong> {section.risks.join(" ")}</p>
      <p className="muted">{section.recommendation}</p>
    </>
  );
}
