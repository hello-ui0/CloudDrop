import { motion } from "framer-motion";

export default function ProgressBar({ progress = 0, label }) {
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
  return (
    <div>
      <div className="flex justify-between text-xs text-white/60 mb-1">
        <span>{label ? `Downloading ${label.toUpperCase()}…` : "Downloading…"}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue"
          animate={{ width: `${pct}%` }}
          transition={{ ease: "easeOut", duration: 0.3 }}
        />
      </div>
    </div>
  );
}
