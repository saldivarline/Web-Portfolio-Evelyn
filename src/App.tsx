import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SeminarsSection } from './components/SeminarsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingSparkles, PixelSparkleDivider, SparkleStar } from './components/PixelIcons';

/**
 * Root Application Component.
 * Wraps everything in Framer Motion's `MotionConfig reducedMotion="user"`
 * and tracks the currently visible section via IntersectionObserver.
 */
export function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="os-desktop-grid relative min-h-screen overflow-x-clip">
        {/* Skip link for keyboard & screen reader accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:border-2 focus:border-plum-900 focus:bg-lavender-300 focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-medium focus:text-plum-900"
        >
          Skip to main content
        </a>

        <FloatingSparkles />

        <Navbar activeSection={activeSection} />

        <main id="main-content" className="relative z-10">
          <HeroSection />

          {/* Retro Y2K OS Status Ribbon */}
          <div
            aria-hidden="true"
            className="mx-auto max-w-6xl px-4 pb-2 sm:px-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 rounded-2xl border-2 border-plum-900 bg-peach-200/90 px-4 py-2 font-mono text-xs font-medium text-plum-900 shadow-[3px_3px_0px_#3B1D5A]">
              <span className="inline-flex items-center gap-1.5">
                <SparkleStar size={14} fill="#F77870" />
                <span>BUKIDNON, PH</span>
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5">
                <SparkleStar size={14} fill="#CDB8FF" />
                <span>WEB &amp; IOT BUILDS</span>
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5">
                <SparkleStar size={14} fill="#FFF9F8" />
                <span>BSIT PORTFOLIO</span>
              </span>
            </div>
          </div>

          <AboutSection />
          <PixelSparkleDivider />
          <EducationSection />
          <PixelSparkleDivider />
          <ProjectsSection />
          <PixelSparkleDivider />
          <SeminarsSection />
          <PixelSparkleDivider />
          <SkillsSection />
          <PixelSparkleDivider />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
