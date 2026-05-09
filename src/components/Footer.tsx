import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 mb-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-base sm:text-lg font-black text-white">
                Œ
              </div>
              <span className="font-bold text-white tracking-wide text-sm sm:text-base">
                Le Pouvoir de l'Image
              </span>
            </Link>
            <p className="text-white/40 text-xs sm:text-sm leading-relaxed max-w-md">
              Une exploration interactive de l'influence des images sur la psychologie humaine, les émotions et la perception de la réalité.
            </p>
          </div>
          <div>
            <h4 className="text-white/80 font-semibold mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Navigation</h4>
            <div className="flex flex-col gap-1 sm:gap-2">
              {[
                { to: "/analyseur", label: "Analyseur" },
                { to: "/vrai-ou-faux", label: "Vrai ou Faux" },
                { to: "/emotions", label: "Émotions" },
                { to: "/psychologie", label: "Psychologie" },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="text-white/40 hover:text-neon-cyan transition-colors text-xs sm:text-sm">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white/80 font-semibold mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Fingerprint</h4>
            <div className="glass-light rounded-lg p-3 border border-white/5">
              <p className="text-neon-cyan font-mono text-xs tracking-wider">lucii.achrf.3ti3</p>
              <p className="text-white/20 text-[10px] mt-1">Signature digitale</p>
            </div>
          </div>
        </div>
        <div className="mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-white/20 text-[10px] sm:text-xs">© 2026 Le Pouvoir de l'Image.</p>
          <div className="flex items-center gap-2">
            <span className="text-white/15 text-[10px] sm:text-xs">Propulsé par l'IA</span>
            <span className="w-1 h-1 rounded-full bg-neon-cyan/30" />
            <span className="text-white/15 text-[10px] sm:text-xs font-mono">lucii.achrf.3ti3</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
