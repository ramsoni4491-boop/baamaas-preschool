import { useState } from 'react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { PhilosophySection } from './PhilosophySection';
import { ProgramsSection } from './ProgramsSection';
import { JourneySection } from './JourneySection';
import { TestimonialsSection } from './TestimonialsSection';
import { FaqSection } from './FaqSection';
import { InquiryFooterSection } from './InquiryFooterSection';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState('Playgroup (1.5 – 2.5 Years)');

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#334155]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PhilosophySection />
        <ProgramsSection onSelectProgram={setSelectedProgram} />
        <JourneySection />
        <TestimonialsSection />
        <FaqSection />
        <InquiryFooterSection
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
        />
      </main>
    </div>
  );
}
