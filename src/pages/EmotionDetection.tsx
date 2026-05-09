import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import ImageUploader from "@/components/ImageUploader";
import EmotionMeter from "@/components/EmotionMeter";
import GlassCard from "@/components/GlassCard";
import { detectEmotions } from "@/utils/imageAnalysis";
import type { EmotionResult } from "@/types";

const emotionInsights: Record<string, string> = {
  "Joie": "La joie dans une image active le cortex préfrontal gauche, associé aux émotions positives. Les images joyeuses augmentent la dopamine et favorisent l'engagement.",
  "Tristesse": "La tristesse visuelle active l'amygdale et le cortex cingulaire antérieur. Elle peut paradoxalement renforcer l'empathie et la connexion humaine.",
  "Surprise": "La surprise déclenche une réponse rapide du locus cœruleus, libérant de la noradrénaline. L'attention est immédiatement focalisée.",
  "Peur": "La peur visuelle active le circuit amygdalien en moins de 100ms. C'est le mécanisme de survie le plus rapide du cerveau humain.",
  "Colère": "Les images colériques stimulent le système nerveux sympathique. Le rythme cardiaque augmente et les pupilles se dilatent.",
  "Dégoût": "Le dégoût active l'insula antérieure, une région cérébrale liée à la perception des sensations corporelles internes.",
  "Admiration": "L'admiration stimule le système de récompense mésolimbique. Elle inspire et motive, créant un état d'élévation morale.",
  "Sérénité": "La sérénité visuelle active le système parasympathique. Le rythme cardiaque ralentit et la tension artérielle diminue.",
  "Nostalgie": "La nostalgie active le réseau du mode par défaut du cerveau, lié à la mémoire autobiographique et à la construction du soi.",
  "Curiosité": "La curiosité stimule l'hippocampe et active le circuit de la récompense. Elle est le moteur de l'apprentissage et de l'exploration.",
};

export default function EmotionDetection() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [emotions, setEmotions] = useState<EmotionResult[] | null>(null);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);

  const handleImage = useCallback((_file: File, previewUrl: string) => {
    setImagePreview(previewUrl);
    setEmotions(null);
    setSelectedEmotion(null);
    setAnalyzing(true);

    setTimeout(() => {
      const results = detectEmotions(previewUrl);
      setEmotions(results);
      setAnalyzing(false);
    }, 1500);
  }, []);

  const dominantEmotion = emotions?.[0];

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Détection d'Émotions"
          subtitle="Découvrez les émotions qu'une image suscite en vous."
          glow="purple"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div>
            <ImageUploader onImageSelected={handleImage} currentImage={imagePreview} />

            <AnimatePresence>
              {analyzing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 glass-light rounded-2xl p-6 border border-white/5 text-center"
                >
                  <motion.div
                    className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 rounded-full border-2 border-neon-purple/30 border-t-neon-purple"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <p className="text-white/40 text-sm">Détection des signatures émotionnelles...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <AnimatePresence mode="wait">
              {emotions && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <GlassCard glow="purple">
                    <EmotionMeter emotions={emotions} />
                  </GlassCard>

                  {dominantEmotion && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="mt-4 glass-light rounded-xl p-4 sm:p-5 border border-white/5"
                    >
                      <p className="text-sm text-white/50 mb-2">
                        Émotion dominante : <span className="text-white font-bold">{dominantEmotion.emotion}</span>
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {!analyzing && !emotions && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-light rounded-2xl p-8 sm:p-10 border border-white/5 flex flex-col items-center justify-center min-h-[280px]"
                >
                  <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">💭</div>
                  <p className="text-white/40 text-sm text-center px-4">
                    Téléchargez une image pour révéler
                    <br className="sm:hidden" />
                    son empreinte émotionnelle.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Emotion Insights */}
        {emotions && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 sm:mt-12"
          >
            <h3 className="text-base sm:text-lg font-semibold text-white/70 mb-4 sm:mb-6">🧬 Neuroscience des Émotions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {emotions.slice(0, 6).map((emotion) => (
                <motion.button
                  key={emotion.emotion}
                  onClick={() => setSelectedEmotion(selectedEmotion === emotion.emotion ? null : emotion.emotion)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`glass-light rounded-xl p-3 sm:p-4 border text-left transition-all duration-300 active:scale-[0.98] ${
                    selectedEmotion === emotion.emotion
                      ? "border-neon-purple/40 bg-neon-purple/5"
                      : "border-white/5 hover:border-white/15"
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-xl sm:text-2xl">{emotion.icon}</span>
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-white/80">{emotion.emotion}</p>
                      <p className="text-[10px] sm:text-xs text-white/40">{Math.round(emotion.score)}% d'intensité</p>
                    </div>
                  </div>
                  <AnimatePresence>
                    {selectedEmotion === emotion.emotion && emotionInsights[emotion.emotion] && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-[10px] sm:text-xs text-white/50 mt-2 sm:mt-3 leading-relaxed overflow-hidden"
                      >
                        {emotionInsights[emotion.emotion]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
