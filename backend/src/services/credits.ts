import { UserModel } from "../models/User";
import { UsageEventModel } from "../models/UsageEvent";
import { badRequest, notFound } from "../lib/errors";

export const CREDIT_COST = {
  analysis: 10,
  simulation: 5,
  pitch: 20,
  plan: 25
} as const;

export const consumeCredits = async (userId: string, action: keyof typeof CREDIT_COST, metadata?: Record<string, unknown>) => {
  const amount = CREDIT_COST[action];
  const user = await UserModel.findById(userId);
  if (!user) {
    throw notFound("User not found");
  }

  if (user.plan !== "premium" && user.credits < amount) {
    throw badRequest("Insufficient credits");
  }

  if (user.plan !== "premium") {
    user.credits -= amount;
    await user.save();
  }

  await UsageEventModel.create({ userId, action, creditsUsed: amount, metadata });
  return user;
};

export const addCreditsForPlan = async (userId: string, plan: "starter" | "pro" | "premium") => {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw notFound("User not found");
  }

  user.plan = plan;
  if (plan === "starter") user.credits += 200;
  if (plan === "pro") user.credits += 1000;
  if (plan === "premium") user.credits += 100000;

  await user.save();
  return user;
};
