"use client";

import { motion } from "framer-motion";

export function ProgressNeural({ progress, stage }: { progress: number; stage: string }) {
  return (
    <div className="panel progress-neural">
      <motion.div className="neural-core" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} />
      <p>Analyzing with multiple agents...</p>
      <small>{stage}</small>
      <div className="progress-track">
        <motion.div className="progress-fill" animate={{ width: `${progress}%` }} />
      </div>
      <strong>{progress}%</strong>
    </div>
  );
}
