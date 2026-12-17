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
import { FloatingSparkles } from './components/PixelIcons';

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
          <AboutSection />
          <EducationSection />
          <ProjectsSection />
          <SeminarsSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
