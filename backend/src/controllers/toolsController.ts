import { Request, Response } from "express";
import { consumeCredits } from "../services/credits";
import { unauthorized } from "../lib/errors";
import { parseBody } from "../lib/validate";
import { ideaRefSchema, mentorChatSchema, simulationSchema } from "../validators/schemas";

export const whatIfSimulation = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();
  const { assumption } = parseBody(simulationSchema, req.body);

  await consumeCredits(auth.userId, "simulation", { assumption });

  res.json({
    recalculatedScore: Math.round(60 + Math.random() * 35),
    impact: "Pricing strategy change improves retention and CAC payback outlook."
  });
};

export const generatePitchDeck = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();
  const { ideaId } = parseBody(ideaRefSchema, req.body);

  await consumeCredits(auth.userId, "pitch", { ideaId });

  res.json({
    fileUrl: "https://example-cdn.confidex.ai/pitch-decks/sample.pptx",
    note: "Integrate with real PPT generation microservice for production output."
  });
};

export const generateBusinessPlan = async (req: Request, res: Response) => {
  const auth = req.auth;
  if (!auth) throw unauthorized();
  const { ideaId } = parseBody(ideaRefSchema, req.body);

  await consumeCredits(auth.userId, "plan", { ideaId });

  res.json({
    fileUrl: "https://example-cdn.confidex.ai/business-plans/sample.pdf",
    note: "Integrate with real PDF generation microservice for production output."
  });
};

export const mentorChat = async (req: Request, res: Response) => {
  const { prompt } = parseBody(mentorChatSchema, req.body);

  res.json({
    response:
      "Your next best move is to run a constrained pilot in one target city, track activation and retention weekly, then iterate pricing and onboarding based on cohort drop-off."
  });
};
