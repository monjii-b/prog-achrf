import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import GlowText from "@/components/GlowText";
import GlassCard from "@/components/GlassCard";
import NeonButton from "@/components/NeonButton";
import SectionHeading from "@/components/SectionHeading";
import { useMouseParallax } from "@/hooks/useParallax";

const features = [
  {
    icon: "🔍",
    title: "Analyseur d'Image",
    description: "Décodez les secrets visuels : couleurs, composition et impact psychologique grâce à notre IA avancée.",
    link: "/analyseur",
    glow: "cyan" as const,
  },
  {
    icon: "🎭",
    title: "Vrai ou Faux",
    description: "Saurez-vous distinguer une image réelle d'une création artificielle ? Testez votre perception.",
    link: "/vrai-ou-faux",
    glow: "magenta" as const,
  },
  {
    icon: "💭",
    title: "Détection d'Émotions",
    description: "Visualisez les émotions que les images suscitent en vous. Une cartographie émotionnelle en temps réel.",
    link: "/emotions",
    glow: "purple" as const,
  },
];

const stats = [
  { value: "90%", label: "de l'information transmise au cerveau est visuelle" },
  { value: "13ms", label: "suffisent au cerveau pour traiter une image" },
  { value: "65%", label: "de la population est « apprenant visuel »" },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePos = useMouseParallax(30);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.85]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.2]);

  return (
    <div ref={containerRef}>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-neon-cyan/10 blur-[150px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-neon-purple/10 blur-[150px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-magenta/5 blur-[200px]" />
        </div>

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-16 sm:pt-20"
        >
          {/* Eye icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-6 sm:mb-8 rounded-full glass border border-neon-cyan/20 flex items-center justify-center shadow-[0_0_60px_rgba(0,229,255,0.15)]"
            style={{ x: mousePos.x * 0.5, y: mousePos.y * 0.5 }}
          >
            <svg className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-neon-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </motion.div>

          <GlowText as="h1" glow="cyan" size="3xl" className="mb-4 sm:mb-6 tracking-tighter leading-none">
            Le Pouvoir
            <br />
            de l'Image
          </GlowText>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-base sm:text-xl md:text-2xl text-white/40 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light px-2"
          >
            Découvrez comment les images façonnent votre perception,
            influencent vos émotions et redéfinissent votre réalité.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center"
          >
            <NeonButton variant="cyan" size="md" to="/analyseur">
              Commencer l'Exploration
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </NeonButton>
            <NeonButton variant="purple" size="md" to="/psychologie">
              Comprendre la Science
            </NeonButton>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-6 h-10 rounded-full border border-white/15 flex items-start justify-center pt-2">
              <div className="w-1 h-2 rounded-full bg-neon-cyan/60" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── STATS ─── */}
      <section className="py-16 px-4 sm:px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                className="glass-light rounded-2xl p-6 sm:p-8 text-center border border-white/5 active:scale-[0.98] transition-all duration-300"
              >
                <div className="text-4xl sm:text-5xl font-black text-neon-cyan neon-cyan mb-2 sm:mb-3">{stat.value}</div>
                <p className="text-xs sm:text-sm text-white/40 leading-relaxed">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="py-16 px-4 sm:px-6 relative grid-bg">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Explorez l'Univers Visuel"
            subtitle="Trois outils puissants pour comprendre l'influence des images sur votre esprit."
            glow="cyan"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
            {features.map((feature, i) => (
              <Link key={feature.title} to={feature.link}>
                <GlassCard glow={feature.glow} delay={i * 0.12} className="h-full cursor-pointer active:scale-[0.98] transition-transform">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{feature.icon}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{feature.title}</h3>
                  <p className="text-white/40 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── QUOTE ─── */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute -top-12 sm:-top-16 left-1/2 -translate-x-1/2 text-6xl sm:text-8xl text-neon-cyan/10 select-none">"</div>
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-light text-white/70 leading-relaxed italic px-4">
              Une image vaut mille mots.
              <br />
              <span className="text-neon-cyan not-italic font-medium">Mais elle vaut surtout mille émotions.</span>
            </blockquote>
            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/30 tracking-wider uppercase">— La Psychologie de la Perception Visuelle</p>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-2xl sm:rounded-3xl p-8 sm:p-10 md:p-16 text-center border border-neon-cyan/15 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-transparent to-neon-purple/5" />
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
                Prêt à voir le monde <span className="text-neon-cyan neon-cyan">autrement</span> ?
              </h2>
              <p className="text-white/40 text-sm sm:text-base mb-6 sm:mb-8 max-w-xl mx-auto px-2">
                Téléchargez une image et découvrez ce qu'elle révèle sur votre perception et vos émotions.
              </p>
              <NeonButton variant="cyan" size="md" to="/analyseur">
                Analyser une Image
              </NeonButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
