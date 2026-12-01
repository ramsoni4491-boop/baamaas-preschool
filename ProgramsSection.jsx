import creativePlayImg from './creative-play.jpg';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Palette,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import { PROGRAM_CATEGORIES, PROGRAMS } from './preschoolData';
import { PLAYFUL_WIGGLE, Reveal, SOFT_SPRING, VIEWPORT_CONFIG } from './MotionPrimitives';

const PROGRAM_ICONS = {
  playgroup: Baby,
  nursery: Palette,
  lkg: BookOpen,
  ukg: GraduationCap,
  'primary-foundation': Sparkles,
  'daycare-toy-library': Puzzle,
};

const PROGRAM_ACCENTS = {
  amber: {
    pill: 'bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#F59E0B]/30',
    iconBg: 'bg-[#F59E0B]/15 text-[#D97706]',
    check: 'text-[#F59E0B]',
    topBar: 'from-[#F59E0B] to-[#FBBF24]',
    btnHover: 'hover:bg-[#F59E0B] hover:text-[#1E293B] hover:border-[#F59E0B]',
  },
  sky: {
    pill: 'bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#0284C7]/25',
    iconBg: 'bg-[#0284C7]/12 text-[#0284C7]',
    check: 'text-[#0284C7]',
    topBar: 'from-[#0284C7] to-[#38BDF8]',
    btnHover: 'hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]',
  },
  mint: {
    pill: 'bg-[#D1FAE5] text-[#047857] ring-1 ring-[#10B981]/25',
    iconBg: 'bg-[#10B981]/15 text-[#059669]',
    check: 'text-[#10B981]',
    topBar: 'from-[#10B981] to-[#34D399]',
    btnHover: 'hover:bg-[#10B981] hover:text-white hover:border-[#10B981]',
  },
};

export function ProgramsSection({ onSelectProgram }) {
  const [activeCategory, setActiveCategory] = useState('early-years');

  const visiblePrograms = PROGRAMS.filter((prog) => prog.category === activeCategory);

  const handleEnquire = (programName) => {
    onSelectProgram(programName);
    const inquiryEl = document.getElementById('inquiry');
    if (inquiryEl) {
      inquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="bg-[#FFFDF9]/90 py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#92400E]">
              <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
              <span>Tailored Age-Wise Programs</span>
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
              Programs Built for Every Stage from 1.5 to 10 Years
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155]">
              Explore our gentle early-years classrooms and supportive after-school foundation care.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Program categories"
            className="inline-flex self-start md:self-auto rounded-full bg-white p-1.5 shadow-sm ring-1 ring-slate-200/80"
          >
            {PROGRAM_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    isActive ? 'text-white' : 'text-[#334155] hover:text-[#1E293B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="program-tab-pill"
                      transition={SOFT_SPRING}
                      className="absolute inset-0 rounded-full bg-[#1E293B] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Creative Play Visual Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 rounded-3xl bg-white p-5 sm:p-8 shadow-[0_14px_40px_rgb(30,41,59,0.05)] ring-1 ring-slate-200/80"
        >
          <div className="lg:col-span-6 order-2 lg:order-1 lg:pr-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold text-[#0369A1]">
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Montessori &amp; Play-Way Discovery</span>
            </span>
            <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#1E293B] leading-snug">
              Creative Hands, Curious Minds &amp; Wooden Tactile Play
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
              Every program pairs joyful art, brush painting, and wooden alphabet puzzles with
              structured daily worksheets—building fine-motor mastery and calm concentration
              naturally.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {['Watercolor & Clay Art', 'Wooden Alphabet Boards', 'Guided Daily Worksheets'].map(
                (pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-bold text-[#1E293B] ring-1 ring-slate-200/80"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                    <span>{pill}</span>
                  </span>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={SOFT_SPRING}
              className="relative overflow-hidden rounded-3xl bg-[#FFFDF9] shadow-[0_16px_36px_-10px_rgba(30,41,59,0.14)] ring-1 ring-[#0284C7]/20"
            >
              <img
                src={creativePlayImg}
                alt="Smiling young girl painting at a sunlit wooden table with crayons and alphabet puzzle"
                className="w-full h-auto aspect-[16/9] object-cover block"
                loading="lazy"
                decoding="async"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/45"
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Program Cards Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visiblePrograms.length === 2
              ? 'md:grid-cols-2 max-w-4xl mx-auto'
              : 'md:grid-cols-2 lg:grid-cols-2'
          }`}
        >
          {visiblePrograms.map((program, idx) => {
            const accent = PROGRAM_ACCENTS[program.accent];
            const ProgramIcon = PROGRAM_ICONS[program.id] || Sparkles;
            return (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03, y: -6, rotate: idx % 2 === 0 ? 0.35 : -0.35 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgb(30,41,59,0.05)] ring-1 ring-slate-200/80 transition-shadow duration-300 hover:shadow-[0_22px_50px_rgb(30,41,59,0.1)]"
              >
                {/* Top subtle gradient accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${accent.topBar}`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={PLAYFUL_WIGGLE}
                        whileTap={PLAYFUL_WIGGLE}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${accent.iconBg}`}
                      >
                        <ProgramIcon className="h-5 w-5" aria-hidden="true" />
                      </motion.div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E293B]">
                        {program.name}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${accent.pill}`}
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{program.ageGroup}</span>
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm font-semibold text-[#0284C7]">{program.subtitle}</p>

                  <ul className="mt-5 space-y-3">
                    {program.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-[#334155]">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${accent.check}`}
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-slate-100">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    transition={SOFT_SPRING}
                    onClick={() => handleEnquire(`${program.name} (${program.ageGroup})`)}
                    className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-200 bg-[#FFFDF9] px-5 py-2.5 text-sm font-bold text-[#1E293B] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${accent.btnHover}`}
                  >
                    <span>Enquire for This Program</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
