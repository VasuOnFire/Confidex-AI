import { Request, Response } from "express";
import { IdeaModel } from "../models/Idea";
import { ReportModel } from "../models/Report";
import { consumeCredits } from "../services/credits";
import { orchestrateIdeaAnalysis } from "../services/orchestrator";
import { encryptText } from "../utils/crypto";
import { unauthorized, notFound } from "../lib/errors";
import { parseBody } from "../lib/validate";
import { ideaCreateSchema } from "../validators/schemas";

export const createIdea = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  const { title, description, audience, budget, location, confidentialMode, autoDeleteDays } = parseBody(ideaCreateSchema, req.body);

  await consumeCredits(auth.userId, "analysis", { title });

  const payload = encryptText(JSON.stringify({ title, description, audience, budget, location }));
  const autoDeleteAt = autoDeleteDays ? new Date(Date.now() + autoDeleteDays * 24 * 60 * 60 * 1000) : undefined;

  const idea = await IdeaModel.create({
    userId: auth.userId,
    title,
    encryptedPayload: payload,
    confidentialMode: confidentialMode ?? true,
    autoDeleteAt
  });

  void orchestrateIdeaAnalysis(String(idea._id), auth.userId);

  res.status(201).json({ ideaId: idea._id, status: idea.status });
};

export const listIdeas = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  const ideas = await IdeaModel.find({ userId: auth.userId }).sort({ createdAt: -1 }).lean();
  res.json(ideas);
};

export const getIdeaReport = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();

  const idea = await IdeaModel.findOne({ _id: req.params.ideaId, userId: auth.userId });
  if (!idea) throw notFound("Idea not found");
  if (!idea.latestReportId) return res.status(202).json({ message: "Report in progress", status: idea.status });

  const report = await ReportModel.findById(idea.latestReportId);
  res.json(report);
};
