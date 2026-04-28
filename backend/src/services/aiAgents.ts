const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type AgentResult = {
  score: number;
  highlights: string[];
  risks: string[];
  recommendation: string;
};

type IdeaSnapshot = {
  title: string;
  description: string;
  audience: string;
  budget: string;
  location: string;
};

const hashToScore = (seed: string, base: number) => {
  const value = [...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return Math.max(35, Math.min(95, base + (value % 17) - 8));
};

const makeResult = (name: string, idea: IdeaSnapshot, base: number): AgentResult => ({
  score: hashToScore(`${name}:${idea.title}:${idea.audience}:${idea.location}`, base),
  highlights: [
    `${name}: ${idea.title} has measurable traction potential in ${idea.location}.`,
    `${name}: target audience clarity (${idea.audience.slice(0, 80)}) is above average.`
  ],
  risks: [`${name}: execution assumptions in budget (${idea.budget}) need milestone validation.`],
  recommendation: `${name}: run a 4-week pilot and instrument activation, retention, and CAC before scale.`
});

export const runMarketAgent = async (idea: IdeaSnapshot) => {
  await sleep(700);
  return makeResult("Market", idea, 72);
};

export const runFinanceAgent = async (idea: IdeaSnapshot) => {
  await sleep(650);
  return makeResult("Finance", idea, 68);
};

export const runExecutionAgent = async (idea: IdeaSnapshot) => {
  await sleep(800);
  return makeResult("Execution", idea, 70);
};

export const runMarketingAgent = async (idea: IdeaSnapshot) => {
  await sleep(750);
  return makeResult("Marketing", idea, 67);
};

export const runRiskAgent = async (idea: IdeaSnapshot) => {
  await sleep(620);
  return makeResult("Risk", idea, 65);
};

export const runInnovationAgent = async (idea: IdeaSnapshot) => {
  await sleep(730);
  return makeResult("Innovation", idea, 74);
};
