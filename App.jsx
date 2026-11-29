import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ProgramsSection } from './components/ProgramsSection';
import { JourneySection } from './components/JourneySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { InquiryFooterSection } from './components/InquiryFooterSection';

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
