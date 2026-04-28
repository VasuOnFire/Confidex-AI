"use client";

import { create } from "zustand";
import type { AuthState, LanguageCode, Idea, Report } from "./types";

type AppStore = AuthState & {
  language: LanguageCode;
  ideas: Idea[];
  activeReport: Report | null;
  progress: { ideaId: string; value: number; stage: string } | null;
  setToken: (token: string | null) => void;
  setUser: (user: AuthState["user"]) => void;
  setLanguage: (language: LanguageCode) => void;
  setIdeas: (ideas: Idea[]) => void;
  setActiveReport: (report: Report | null) => void;
  setProgress: (progress: AppStore["progress"]) => void;
  logout: () => void;
};

export const useAppStore = create<AppStore>((set) => ({
  token: null,
  user: null,
  language: "en",
  ideas: [],
  activeReport: null,
  progress: null,
  setToken: (token) => set({ token }),
  setUser: (user) => set({ user, language: user?.preferredLanguage ?? "en" }),
  setLanguage: (language) => set({ language }),
  setIdeas: (ideas) => set({ ideas }),
  setActiveReport: (activeReport) => set({ activeReport }),
  setProgress: (progress) => set({ progress }),
  logout: () => set({ token: null, user: null, ideas: [], activeReport: null, progress: null })
}));
