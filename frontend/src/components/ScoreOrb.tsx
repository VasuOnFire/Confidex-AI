"use client";

import { motion } from "framer-motion";

export function ScoreOrb({ score }: { score: number }) {
  const ring = Math.max(0, Math.min(100, score));

  return (
    <motion.div
      className="score-orb"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <svg viewBox="0 0 120 120" className="score-svg" role="img" aria-label={`Overall score ${ring}`}>
        <circle cx="60" cy="60" r="48" className="score-bg" />
        <circle cx="60" cy="60" r="48" className="score-value" style={{ strokeDasharray: `${Math.PI * 2 * 48}`, strokeDashoffset: `${Math.PI * 2 * 48 * (1 - ring / 100)}` }} />
      </svg>
      <div className="score-center">
        <strong>{ring}</strong>
        <span>/100</span>
      </div>
    </motion.div>
  );
}
