import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import ImageUploader from "@/components/ImageUploader";
import AnalysisResults from "@/components/AnalysisResults";
import EmotionMeter from "@/components/EmotionMeter";
import { analyzeImage } from "@/utils/imageAnalysis";
import type { ImageAnalysis } from "@/types";

export default function ImageAnalyzer() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const handleImage = useCallback((file: File, previewUrl: string) => {
    setImagePreview(previewUrl);
    setAnalysis(null);
    setAnalyzing(true);

    // Simulate AI analysis delay
    setTimeout(() => {
      const result = analyzeImage(previewUrl, file.name);
      setAnalysis(result);
      setAnalyzing(false);
    }, 1800);
  }, []);

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Analyseur d'Image"
          subtitle="Téléchargez une image et découvrez son analyse psychologique complète : couleurs, composition, impact émotionnel."
          glow="cyan"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div>
            <ImageUploader onImageSelected={handleImage} currentImage={imagePreview} />
          </div>

          <div>
            <AnimatePresence mode="wait">
              {analyzing && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-light rounded-2xl p-8 sm:p-10 border border-white/5 flex flex-col items-center justify-center h-full min-h-[280px]"
                >
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 mb-4 sm:mb-6">
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-neon-cyan/30"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                      className="absolute inset-2 rounded-full border-2 border-t-neon-cyan border-transparent"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  <p className="text-white/50 text-sm">Analyse en cours...</p>
                  <p className="text-white/25 text-xs mt-2">Décodage des signatures visuelles</p>
                </motion.div>
              )}

              {!analyzing && analysis && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <AnalysisResults analysis={analysis} />
                </motion.div>
              )}

              {!analyzing && !analysis && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-light rounded-2xl p-8 sm:p-10 border border-white/5 flex flex-col items-center justify-center h-full min-h-[280px]"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full glass border border-white/10 flex items-center justify-center mb-4">
                    <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                    </svg>
                  </div>
                  <p className="text-white/40 text-sm text-center px-4">
                    Téléchargez une image pour découvrir
                    <br className="sm:hidden" />
                    son analyse psychologique complète.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 sm:mt-10 glass rounded-2xl p-6 sm:p-8 border border-white/5"
          >
            <EmotionMeter emotions={analysis.emotions} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
