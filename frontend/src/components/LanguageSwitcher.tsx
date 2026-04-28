"use client";

import { useAppStore } from "@/lib/store";

export function LanguageSwitcher() {
  const { language, setLanguage } = useAppStore();

  return (
    <div className="language-switcher">
      <button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
      <button className={language === "hi" ? "active" : ""} onClick={() => setLanguage("hi")}>हिं</button>
      <button className={language === "te" ? "active" : ""} onClick={() => setLanguage("te")}>తె</button>
    </div>
  );
}
