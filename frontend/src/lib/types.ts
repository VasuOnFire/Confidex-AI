export type LanguageCode = "en" | "hi" | "te";

export type Plan = "free" | "starter" | "pro" | "premium";

export type AuthState = {
  token: string | null;
  user: {
    _id: string;
    name: string;
    email: string;
    role: "user" | "admin";
    credits: number;
    plan: Plan;
    preferredLanguage: LanguageCode;
    twoFactorEnabled: boolean;
  } | null;
};

export type Idea = {
  _id: string;
  title: string;
  status: "pending" | "analyzing" | "completed" | "failed";
  confidentialMode: boolean;
  createdAt: string;
};

export type AgentSection = {
  score: number;
  highlights: string[];
  risks: string[];
  recommendation: string;
};

export type Report = {
  _id: string;
  overallScore: number;
  fundingScore: number;
  recommendation: string;
  summary: string;
  disclaimer: string;
  sections: {
    market: AgentSection;
    finance: AgentSection;
    execution: AgentSection;
    marketing: AgentSection;
    risk: AgentSection;
    innovation: AgentSection;
  };
};
