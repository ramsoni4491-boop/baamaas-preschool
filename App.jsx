import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AmbientBackdrop } from './AmbientBackdrop';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { PhilosophySection } from './PhilosophySection';
import { ProgramsSection } from './ProgramsSection';
import { CampusGallerySection } from './CampusGallerySection';
import { CampusTourSection } from './CampusTourSection';
import { JourneySection } from './JourneySection';
import { TestimonialsSection } from './TestimonialsSection';
import { FaqSection } from './FaqSection';
import { InquiryFooterSection } from './InquiryFooterSection';
import { StorybookPortalSplash } from './StorybookPortalSplash';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('Playgroup (1.5 – 2.5 Years)');
  const [portalVisible, setPortalVisible] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);

  // Lock background scrolling only while the portal overlay is active
  useEffect(() => {
    if (!portalVisible) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [portalVisible]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={hasEntered ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={!portalVisible ? { transform: 'none' } : undefined}
        className="relative min-h-screen flex flex-col bg-[#FFFDF9] text-[#334155]"
      >
        <AmbientBackdrop />
        <Navbar />
        <main className="relative z-10 flex-1">
          <HeroSection />
          <PhilosophySection />
          <ProgramsSection onSelectProgram={setSelectedProgram} />
          <CampusGallerySection />
          <CampusTourSection />
          <JourneySection />
          <TestimonialsSection />
          <FaqSection />
          <InquiryFooterSection
            selectedProgram={selectedProgram}
            onProgramChange={setSelectedProgram}
          />
        </main>
      </motion.div>

      <AnimatePresence>
        {portalVisible && (
          <StorybookPortalSplash
            onEnterStart={() => setHasEntered(true)}
            onComplete={() => setPortalVisible(false)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
