import { motion } from "framer-motion";
import { CloudDownload } from "lucide-react";

export default function Splash() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 grid place-items-center"
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative">
          <div className="absolute inset-0 blur-2xl bg-gradient-to-br from-neon-purple to-neon-blue rounded-3xl opacity-70" />
          <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-neon-purple to-neon-blue grid place-items-center shadow-glow">
            <CloudDownload className="w-10 h-10 text-white" />
          </div>
        </div>
        <div className="text-2xl font-semibold tracking-tight">CloudDrop</div>
        <div className="text-xs text-white/50">Loading premium experience…</div>
      </motion.div>
    </motion.div>
  );
}
