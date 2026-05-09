import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import GlowText from "@/components/GlowText";

const sections = [
  {
    title: "Le Cerveau Visuel",
    icon: "🧠",
    content: "Le cortex visuel occupe près de 30% de notre cerveau. Chaque seconde, nos yeux capturent l'équivalent de 10 millions de bits d'information. Cette capacité extraordinaire fait de la vision notre sens dominant, façonnant notre compréhension du monde bien avant que les mots n'interviennent.",
    stat: "30%",
    statLabel: "du cortex cérébral dédié à la vision",
  },
  {
    title: "Traitement Subconscient",
    icon: "⚡",
    content: "Le cerveau traite les images en seulement 13 millisecondes. Avant même que vous n'ayez conscience de regarder une image, votre amygdale a déjà évalué son contenu émotionnel. C'est ce qui explique pourquoi certaines images nous font réagir instantanément, sans réflexion consciente.",
    stat: "13 ms",
    statLabel: "pour traiter une image",
  },
  {
    title: "Mémoire et Images",
    icon: "💾",
    content: "Les informations visuelles sont retenues 6 fois mieux que les informations textuelles. Le « picture superiority effect » démontre que les images créent des traces mnésiques plus profondes et plus durables dans notre cerveau, activant simultanément les systèmes de mémoire sémantique et épisodique.",
    stat: "6×",
    statLabel: "meilleure rétention visuelle",
  },
  {
    title: "Couleurs et Émotions",
    icon: "🎨",
    content: "Chaque couleur déclenche une réponse physiologique mesurable. Le rouge augmente le rythme cardiaque, le bleu le ralentit. Le vert réduit le stress oculaire. Ces réponses sont universelles et traversent les cultures — elles sont ancrées dans notre évolution biologique.",
    stat: "80%",
    statLabel: "de l'impact visuel vient de la couleur",
  },
  {
    title: "Manipulation Visuelle",
    icon: "🎭",
    content: "À l'ère de l'intelligence artificielle, la frontière entre réel et artificiel s'estompe. Les deepfakes et images générées par IA exploitent nos biais cognitifs visuels. Comprendre ces mécanismes devient essentiel pour naviguer dans un monde saturé d'images manipulées.",
    stat: "96%",
    statLabel: "des deepfakes sont indétectables à l'œil nu",
  },
  {
    title: "Thérapie par l'Image",
    icon: "✨",
    content: "La thérapie par l'art visuel est utilisée pour traiter les traumatismes, l'anxiété et la dépression. Les images permettent d'accéder à des émotions que les mots ne peuvent exprimer. Le cerveau traite les métaphores visuelles de la même manière que les expériences réelles.",
    stat: "70%",
    statLabel: "de réduction des symptômes anxieux",
  },
];

const timeline = [
  { year: "~30 000 av. J.-C.", event: "Premières peintures rupestres — l'humanité commence à communiquer par l'image" },
  { year: "1839", event: "Invention de la photographie — le réel devient reproductible" },
  { year: "1895", event: "Cinématographe — l'image en mouvement captive les foules" },
  { year: "1954", event: "Télévision couleur — les images envahissent les foyers" },
  { year: "1990", event: "Photoshop — l'ère de la manipulation visuelle de masse" },
  { year: "2014", event: "GANs (Generative Adversarial Networks) — l'IA apprend à créer des images" },
  { year: "2022", event: "DALL·E, Midjourney, Stable Diffusion — l'image synthétique devient indiscernable" },
];

export default function Psychology() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Psychologie de l'Image"
          subtitle="Une plongée scientifique dans les mécanismes cérébraux qui gouvernent notre perception des images."
          glow="purple"
        />

        {/* Hero Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-14 text-center mb-10 sm:mb-16 border border-neon-purple/15 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-cyan/5" />
          <div className="relative z-10">
            <GlowText as="h2" glow="purple" size="lg" className="mb-4 sm:mb-6">
              Voir, c'est croire.
              <br />
              <span className="text-white/40 text-lg sm:text-2xl font-light">Mais est-ce vraiment voir la vérité ?</span>
            </GlowText>
            <p className="text-white/40 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed px-2">
              Chaque jour, nous traitons des milliers d'images. Chacune laisse une empreinte dans notre cerveau,
              modifie nos émotions, influence nos décisions. Comprendre ces mécanismes, c'est reprendre le contrôle.
            </p>
          </div>
        </motion.div>

        {/* Key Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {sections.map((section, i) => (
            <GlassCard key={section.title} glow="purple" delay={i * 0.08} className="group">
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{section.icon}</div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">{section.title}</h3>
              <p className="text-white/40 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">{section.content}</p>
              <div className="pt-3 sm:pt-4 border-t border-white/5">
                <span className="text-xl sm:text-2xl font-black text-neon-purple neon-purple">{section.stat}</span>
                <p className="text-[10px] sm:text-xs text-white/30 mt-1">{section.statLabel}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 sm:mb-20"
        >
          <h2 className="text-xl sm:text-3xl font-bold text-white text-center mb-8 sm:mb-12">
            📜 Histoire de l'Image
          </h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple/50 via-neon-cyan/30 to-transparent -translate-x-1/2" />

            <div className="space-y-6 sm:space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`flex items-start gap-4 sm:gap-6 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="glass-light rounded-xl p-3 sm:p-4 border border-white/5 inline-block max-w-full">
                      <span className="text-neon-cyan font-bold text-xs sm:text-sm">{item.year}</span>
                      <p className="text-white/60 text-xs sm:text-sm mt-1 leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-neon-purple shadow-[0_0_15px_rgba(123,47,255,0.5)] z-10 shrink-0 mt-1.5 sm:mt-2" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center border border-neon-cyan/10"
        >
          <h3 className="text-lg sm:text-2xl font-bold text-white mb-3 sm:mb-4">
            Le Pouvoir est entre vos Mains
          </h3>
          <p className="text-white/40 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2">
            Comprendre comment les images influencent votre cerveau est la première étape pour devenir un spectateur éclairé. 
            Chaque image que vous voyez raconte une histoire — apprenez à lire entre les pixels.
          </p>
          <div className="text-neon-cyan/40 text-xs sm:text-sm">
            « L'œil ne voit que ce que l'esprit est prêt à comprendre. » — Henri Bergson
          </div>
        </motion.div>
      </div>
    </div>
  );
}
