import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ParticleBackground from "./ParticleBackground";
import PageTransition from "./PageTransition";

export default function Layout() {
  const location = useLocation();

  return (
    <div className="grain min-h-screen bg-deep text-white relative">
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
