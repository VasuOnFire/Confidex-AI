"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const slides = [
  "Analyze your startup idea instantly",
  "AI-powered multi-agent intelligence",
  "100% confidential & secure"
];

export function OnboardingSlides() {
  return (
    <div className="onboarding-wrap">
      {slides.map((text, index) => (
        <motion.article
          key={text}
          className="panel onboarding-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.15 }}
        >
          <div className="floating-orb" />
          <h2>{text}</h2>
        </motion.article>
      ))}
      <Link href="/auth" className="primary cta">Get Started</Link>
    </div>
  );
}
