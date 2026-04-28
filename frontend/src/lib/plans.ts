import type { Plan } from "./types";

export const PLAN_DETAILS: Record<Plan, { name: string; price: string; credits: string; description: string }> = {
  free: {
    name: "Free",
    price: "₹0",
    credits: "20 credits",
    description: "Perfect for trying Confidex AI with basic evaluations."
  },
  starter: {
    name: "Starter",
    price: "₹99/month",
    credits: "200 credits",
    description: "For solo founders validating startup ideas quickly."
  },
  pro: {
    name: "Pro",
    price: "₹299/month",
    credits: "1000 credits",
    description: "For teams requiring full multi-agent validation workflows."
  },
  premium: {
    name: "Premium",
    price: "₹799/month",
    credits: "Unlimited (fair use)",
    description: "For power users building and iterating at scale."
  }
};

export const CREDIT_COST = {
  analysis: 10,
  simulation: 5,
  pitch: 20,
  plan: 25
} as const;
