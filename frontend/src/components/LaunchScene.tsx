"use client";

import { motion } from "framer-motion";

export function LaunchScene() {
  return (
    <div className="launch-scene panel">
      <motion.div className="logo-core" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }}>
        <div className="logo-layer" />
        <div className="logo-layer" />
        <div className="logo-text">CX</div>
      </motion.div>
      <motion.h1 initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 }}>
        Confidex AI
      </motion.h1>
      <motion.p initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
        Your AI Startup Co-Founder
      </motion.p>
    </div>
  );
}
