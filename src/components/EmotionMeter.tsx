import { motion } from "framer-motion";
import type { EmotionResult } from "@/types";

interface EmotionMeterProps {
  emotions: EmotionResult[];
}

export default function EmotionMeter({ emotions }: EmotionMeterProps) {
  const maxScore = Math.max(...emotions.map((e) => e.score), 1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">💭 Émotions Détectées</h3>
      {emotions.map((emotion, i) => (
        <motion.div
          key={emotion.emotion}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="flex items-center gap-4"
        >
          <span className="text-2xl w-8 text-center">{emotion.icon}</span>
          <span className="w-24 text-sm text-white/60 font-medium">{emotion.emotion}</span>
          <div className="flex-1 h-3 glass rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: emotion.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(emotion.score / maxScore) * 100}%` }}
              transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
            />
          </div>
          <span className="w-10 text-right text-sm text-white/40 font-mono">{Math.round(emotion.score)}%</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
