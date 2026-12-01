import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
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

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('Playgroup (1.5 – 2.5 Years)');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#FFFDF9] text-[#334155]">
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
      </div>
    </MotionConfig>
  );
}
