import type { LanguageCode } from "./types";

const dictionaries: Record<LanguageCode, Record<string, string>> = {
  en: {
    tagline: "Your AI Startup Co-Founder",
    getStarted: "Get Started",
    dashboard: "Dashboard",
    submitIdea: "Analyze Idea",
    advisory: "AI-generated insights are advisory, not guaranteed.",
    confidentiality: "100% confidential & secure"
  },
  hi: {
    tagline: "आपका AI स्टार्टअप सह-संस्थापक",
    getStarted: "शुरू करें",
    dashboard: "डैशबोर्ड",
    submitIdea: "आइडिया विश्लेषण करें",
    advisory: "AI द्वारा बनाई गई जानकारी सलाह है, गारंटी नहीं।",
    confidentiality: "100% गोपनीय और सुरक्षित"
  },
  te: {
    tagline: "మీ AI స్టార్టప్ సహ వ్యవస్థాపకుడు",
    getStarted: "ప్రారంభించండి",
    dashboard: "డ్యాష్‌బోర్డ్",
    submitIdea: "ఐడియాను విశ్లేషించండి",
    advisory: "AI సూచనలు మార్గదర్శకమే, హామీ కాదు.",
    confidentiality: "100% గోప్యత & భద్రత"
  }
};

export const t = (lang: LanguageCode, key: string) => dictionaries[lang][key] ?? key;
