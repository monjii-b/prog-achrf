import { motion } from "framer-motion";
import type { ImageAnalysis } from "@/types";

interface AnalysisResultsProps {
  analysis: ImageAnalysis;
}

export default function AnalysisResults({ analysis }: AnalysisResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6"
    >
      {/* Colors */}
      <div className="glass-light rounded-xl p-5 border border-white/5">
        <h3 className="text-sm uppercase tracking-wider text-white/50 mb-4">🎨 Palette Chromatique</h3>
        <div className="flex gap-3 flex-wrap">
          {analysis.colors.map((c) => (
            <div key={c.hex} className="flex items-center gap-3 glass rounded-lg px-4 py-3 border border-white/5">
              <div className="w-10 h-10 rounded-lg shadow-lg" style={{ backgroundColor: c.hex }} />
              <div>
                <p className="text-sm font-medium text-white/80">{c.name}</p>
                <p className="text-xs text-white/40">{c.percentage}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Composition & Mood */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-light rounded-xl p-5 border border-white/5">
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-2">📐 Composition</h3>
          <p className="text-white/70 text-sm leading-relaxed">{analysis.composition}</p>
        </div>
        <div className="glass-light rounded-xl p-5 border border-white/5">
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-2">🌙 Ambiance</h3>
          <p className="text-white/70 text-sm leading-relaxed">{analysis.mood}</p>
        </div>
      </div>

      {/* Psychological Impact */}
      <div className="glass-light rounded-xl p-5 border border-neon-purple/15">
        <h3 className="text-sm uppercase tracking-wider text-neon-purple mb-2">🧠 Impact Psychologique</h3>
        <p className="text-white/70 text-sm leading-relaxed">{analysis.psychologicalImpact}</p>
      </div>

      {/* Scores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-light rounded-xl p-5 border border-white/5">
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-3">🔍 Fiabilité de l'Analyse</h3>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 glass rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${analysis.reliabilityScore}%` }}
                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              />
            </div>
            <span className="text-neon-cyan font-bold text-sm">{analysis.reliabilityScore}%</span>
          </div>
        </div>
        <div className="glass-light rounded-xl p-5 border border-white/5">
          <h3 className="text-sm uppercase tracking-wider text-white/50 mb-3">✨ Qualité Technique</h3>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 glass rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-neon-magenta to-neon-amber rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${analysis.technicalQuality}%` }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-neon-magenta font-bold text-sm">{analysis.technicalQuality}%</span>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap">
        {analysis.tags.map((tag) => (
          <span key={tag} className="px-3 py-1.5 text-xs rounded-full glass-light border border-white/10 text-white/50 uppercase tracking-wider">
            #{tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
