import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  CalendarCheck,
  Eye,
  HeartHandshake,
  Puzzle,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { CAMPUS_FACILITIES, JOURNEY_STEPS } from './preschoolData';
import { PLAYFUL_WIGGLE, Reveal, SOFT_SPRING, VIEWPORT_CONFIG } from './MotionPrimitives';

const STEP_ICONS = {
  CalendarCheck,
  Smile,
  HeartHandshake,
};

const FACILITY_ICONS = {
  ShieldCheck,
  Puzzle,
  BookOpen,
  Eye,
};

export function JourneySection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 55%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="admissions-journey" className="bg-white/90 py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#10B981]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#047857]">
            A Day at BaaMaa’s &amp; How Admissions Work
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
            Three Gentle Steps to Join Our Family
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#334155]">
            No stressful interviews or rushing—just a warm, unhurried welcome for both parents and
            children at Sanskruti S-Square.
          </p>
        </Reveal>

        {/* 3-Step Horizontal Timeline (Vertical on Mobile) */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Desktop Scroll-Drawing Connector Path */}
          <div
            className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-1 rounded-full bg-slate-100 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleX: lineScale, transformOrigin: 'left center' }}
              className="h-full w-full rounded-full bg-gradient-to-r from-[#F59E0B] via-[#0284C7] to-[#10B981]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {JOURNEY_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[item.iconName];
              const ringStyles = [
                'bg-[#FEF3C7] text-[#B45309] ring-[#F59E0B]/30',
                'bg-[#E0F2FE] text-[#0369A1] ring-[#0284C7]/30',
                'bg-[#D1FAE5] text-[#047857] ring-[#10B981]/30',
              ][idx];

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="relative flex flex-col items-start lg:items-center lg:text-center rounded-3xl bg-[#FFFDF9] p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 lg:flex-col lg:gap-3">
                    <motion.div
                      whileHover={PLAYFUL_WIGGLE}
                      whileTap={PLAYFUL_WIGGLE}
                      transition={SOFT_SPRING}
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ring-4 ring-white shadow-sm ${ringStyles}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </motion.div>
                    <span className="font-display text-xs font-extrabold uppercase tracking-widest text-[#0284C7]">
                      Step {item.step}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg sm:text-xl font-bold text-[#1E293B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Boutique Campus Facilities Highlight Bar */}
        <Reveal delay={0.15} className="mt-12 rounded-3xl bg-[#F8FAFC] p-5 sm:p-7 ring-1 ring-slate-200/80">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                Campus Facilities
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#1E293B]">
                Thoughtfully Crafted Spaces at Sanskruti S-Square
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 flex-1">
              {CAMPUS_FACILITIES.map((facility) => {
                const Icon = FACILITY_ICONS[facility.iconName];
                return (
                  <motion.div
                    key={facility.label}
                    whileHover={{ y: -3, scale: 1.02 }}
                    transition={SOFT_SPRING}
                    className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xs ring-1 ring-slate-200/70"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-semibold text-[#1E293B] leading-snug">
                      {facility.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
