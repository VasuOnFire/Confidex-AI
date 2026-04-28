import { decryptText } from "../utils/crypto";
import { IdeaModel } from "../models/Idea";
import { ReportModel } from "../models/Report";
import {
  runExecutionAgent,
  runFinanceAgent,
  runInnovationAgent,
  runMarketingAgent,
  runMarketAgent,
  runRiskAgent
} from "./aiAgents";
import { socketHub } from "../sockets/hub";

export const orchestrateIdeaAnalysis = async (ideaId: string, userId: string) => {
  const idea = await IdeaModel.findById(ideaId);
  if (!idea) {
    throw new Error("Idea not found");
  }

  idea.status = "analyzing";
  await idea.save();

  const publish = (progress: number, stage: string) =>
    socketHub.emitToUser(userId, "analysis:progress", { ideaId, progress, stage });

  try {
    publish(10, "Idea decrypted");
    if (!idea.encryptedPayload) {
      throw new Error("Idea payload missing");
    }
    const decrypted = decryptText(idea.encryptedPayload);
    const ideaContext = JSON.parse(decrypted) as {
      title: string;
      description: string;
      audience: string;
      budget: string;
      location: string;
    };

    publish(25, "Market + Finance agents running");
    const [market, finance] = await Promise.all([runMarketAgent(ideaContext), runFinanceAgent(ideaContext)]);

    publish(50, "Execution + Marketing agents running");
    const [execution, marketing] = await Promise.all([runExecutionAgent(ideaContext), runMarketingAgent(ideaContext)]);

    publish(70, "Risk + Innovation agents running");
    const [risk, innovation] = await Promise.all([runRiskAgent(ideaContext), runInnovationAgent(ideaContext)]);

    publish(85, "Combining multi-agent output");
    const scores = [market.score, finance.score, execution.score, marketing.score, risk.score, innovation.score];
    const overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const fundingScore = Math.round((market.score * 0.25 + finance.score * 0.25 + execution.score * 0.2 + marketing.score * 0.15 + innovation.score * 0.15));
    const recommendation = overallScore >= 75 ? "High potential. Execute with phased milestones." : "Promising but needs targeted validation before aggressive expansion.";

    const report = await ReportModel.create({
      userId,
      ideaId,
      overallScore,
      fundingScore,
      recommendation,
      summary: `Confidex AI analyzed "${ideaContext.title}" across 6 agents. Focus audience: ${ideaContext.audience}. Location: ${ideaContext.location}.`,
      sections: { market, finance, execution, marketing, risk, innovation }
    });

    await IdeaModel.findByIdAndUpdate(ideaId, {
      status: "completed",
      latestReportId: report._id
    });

    publish(100, "Analysis completed");
    socketHub.emitToUser(userId, "analysis:complete", { ideaId, reportId: report._id });

    return report;
  } catch (error) {
    idea.status = "failed";
    await idea.save();
    socketHub.emitToUser(userId, "analysis:error", { ideaId, error: "Analysis failed" });
    throw error;
  }
};
