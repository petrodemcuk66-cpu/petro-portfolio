import { useEffect, useState } from "react";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import PortfolioSection from "@/components/PortfolioSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Portfolio() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const pct = Math.round(
        (window.pageYOffset /
          (document.documentElement.scrollHeight - window.innerHeight)) *
          100
      );
      setScrollPercent(pct);
      setShowBackToTop(window.pageYOffset > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#020617] text-slate-300 font-sans overflow-x-hidden grid-bg relative min-h-screen">
      <svg
        className="pointer-events-none fixed inset-0 z-[100] h-full w-full opacity-[0.012]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#10b981] via-[#0ea5e9] to-[#8b5cf6] z-50 transition-all duration-100"
        style={{ width: scrollPercent + "%" }}
      />

      <NavBar />
      <HeroSection />
      <StatsBar />
      <AboutSection />
      <SkillsSection />
      <PortfolioSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <BackToTop scrollPercent={scrollPercent} show={showBackToTop} />
    </div>
  );
}
