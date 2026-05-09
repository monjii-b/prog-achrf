import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import ImageUploader from "@/components/ImageUploader";
import NeonButton from "@/components/NeonButton";
import GlassCard from "@/components/GlassCard";
import { detectFake } from "@/utils/imageAnalysis";

// Demo images for the game
const demoImages = [
  { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop", isFake: false, label: "Paysage montagneux" },
  { url: "https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=600&h=400&fit=crop", isFake: true, label: "Créature abstraite" },
  { url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=400&fit=crop", isFake: false, label: "Forêt brumeuse" },
  { url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop", isFake: true, label: "Motif psychédélique" },
];

export default function FakeVsReal() {
  const [gameState, setGameState] = useState<"menu" | "playing" | "result">("menu");
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [userGuess, setUserGuess] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadAnalysis, setUploadAnalysis] = useState<ReturnType<typeof detectFake> | null>(null);

  const currentImage = demoImages[currentRound];

  const handleGuess = (guess: boolean) => {
    setUserGuess(guess);
    setShowResult(true);
    if (guess === currentImage.isFake) {
      setScore((s) => s + 1);
    }
  };

  const nextRound = () => {
    if (currentRound < demoImages.length - 1) {
      setCurrentRound((r) => r + 1);
      setUserGuess(null);
      setShowResult(false);
    } else {
      setGameState("result");
    }
  };

  const resetGame = () => {
    setGameState("menu");
    setCurrentRound(0);
    setScore(0);
    setUserGuess(null);
    setShowResult(false);
  };

  const handleUpload = useCallback((_file: File, previewUrl: string) => {
    setUploadedImage(previewUrl);
    const analysis = detectFake(previewUrl);
    setUploadAnalysis(analysis);
  }, []);

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Vrai ou Faux ?"
          subtitle="Testez votre capacité à distinguer les images réelles des créations artificielles."
          glow="magenta"
        />

        {/* Upload Section */}
        <div className="mb-10 sm:mb-12">
          <h3 className="text-base sm:text-lg font-semibold text-white/70 mb-3 sm:mb-4">📤 Analysez votre image</h3>
          <div className="grid grid-cols-1 gap-4 sm:gap-6">
            <ImageUploader onImageSelected={handleUpload} currentImage={uploadedImage} />
            <AnimatePresence>
              {uploadAnalysis && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-light rounded-2xl p-5 sm:p-6 border border-white/5"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-xl sm:text-2xl ${
                      uploadAnalysis.isFake ? "bg-neon-magenta/15" : "bg-neon-lime/15"
                    }`}>
                      {uploadAnalysis.isFake ? "🤖" : "📷"}
                    </div>
                    <div>
                      <p className={`text-base sm:text-lg font-bold ${uploadAnalysis.isFake ? "text-neon-magenta" : "text-green-400"}`}>
                        {uploadAnalysis.isFake ? "Image Artificielle" : "Image Authentique"}
                      </p>
                      <p className="text-xs sm:text-sm text-white/40">Confiance : {uploadAnalysis.confidence}%</p>
                    </div>
                  </div>
                  <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-4">{uploadAnalysis.explanation}</p>
                  <div className="space-y-2">
                    {uploadAnalysis.indicators.map((ind, i) => (
                      <div key={i} className="flex items-center gap-2 text-[10px] sm:text-xs text-white/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan/60" />
                        {ind}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Game Section */}
        <div className="border-t border-white/5 pt-10 sm:pt-12">
          <h3 className="text-base sm:text-lg font-semibold text-white/70 mb-4 sm:mb-6">🎮 Mode Défi</h3>

          <AnimatePresence mode="wait">
            {gameState === "menu" && (
              <motion.div key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-10 sm:py-12">
                <GlassCard glow="magenta" className="max-w-md mx-auto">
                  <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🎭</div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Prêt pour le défi ?</h3>
                  <p className="text-white/40 text-xs sm:text-sm mb-4 sm:mb-6 px-4">
                    {demoImages.length} images vous attendent. Saurez-vous distinguer le vrai du faux ?
                  </p>
                  <NeonButton variant="magenta" size="md" onClick={() => setGameState("playing")}>
                    Lancer le Défi
                  </NeonButton>
                </GlassCard>
              </motion.div>
            )}

            {gameState === "playing" && (
              <motion.div key="playing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Progress */}
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <div className="flex-1 h-1 glass rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-neon-magenta to-neon-purple rounded-full"
                      animate={{ width: `${((currentRound + (showResult ? 1 : 0)) / demoImages.length) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs sm:text-sm text-white/40 whitespace-nowrap">{currentRound + 1}/{demoImages.length}</span>
                </div>

                {/* Image */}
                <motion.div
                  key={currentRound}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-2xl overflow-hidden border border-white/5 mb-4 sm:mb-6"
                >
                  <img
                    src={currentImage.url}
                    alt={currentImage.label}
                    className="w-full h-56 sm:h-72 md:h-80 object-cover"
                  />
                </motion.div>

                {/* Guess buttons */}
                {!showResult ? (
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <NeonButton variant="purple" size="md" onClick={() => handleGuess(false)}>
                      📷 Image Réelle
                    </NeonButton>
                    <NeonButton variant="magenta" size="md" onClick={() => handleGuess(true)}>
                      🤖 Image Artificielle
                    </NeonButton>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                  >
                    <div className={`text-base sm:text-lg font-bold mb-2 ${
                      userGuess === currentImage.isFake ? "text-green-400" : "text-red-400"
                    }`}>
                      {userGuess === currentImage.isFake ? "✅ Correct !" : "❌ Incorrect !"}
                    </div>
                    <p className="text-white/40 text-xs sm:text-sm mb-4 sm:mb-6 px-4">
                      Cette image est {currentImage.isFake ? "artificielle" : "réelle"}.
                    </p>
                    <NeonButton
                      variant={currentRound < demoImages.length - 1 ? "cyan" : "purple"}
                      size="md"
                      onClick={nextRound}
                    >
                      {currentRound < demoImages.length - 1 ? "Image Suivante" : "Voir les Résultats"}
                    </NeonButton>
                  </motion.div>
                )}
              </motion.div>
            )}

            {gameState === "result" && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 sm:py-12">
                <GlassCard glow={score >= 3 ? "cyan" : "magenta"} className="max-w-md mx-auto">
                  <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">{score >= 3 ? "🏆" : "🧐"}</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                    Score : {score}/{demoImages.length}
                  </h3>
                  <p className="text-white/40 text-xs sm:text-sm mb-4 sm:mb-6 px-4">
                    {score >= 3
                      ? "Excellent ! Votre perception visuelle est très affûtée."
                      : "Les images artificielles deviennent de plus en plus difficiles à détecter."}
                  </p>
                  <NeonButton variant="magenta" size="md" onClick={resetGame}>
                    Rejouer
                  </NeonButton>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
