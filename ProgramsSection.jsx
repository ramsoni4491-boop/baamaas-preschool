import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { PROGRAM_CATEGORIES, PROGRAMS } from './preschoolData';

const PROGRAM_ACCENTS = {
  amber: {
    pill: 'bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#F59E0B]/30',
    check: 'text-[#F59E0B]',
    topBar: 'from-[#F59E0B] to-[#FBBF24]',
    btnHover: 'hover:bg-[#F59E0B] hover:text-[#1E293B] hover:border-[#F59E0B]',
  },
  sky: {
    pill: 'bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#0284C7]/25',
    check: 'text-[#0284C7]',
    topBar: 'from-[#0284C7] to-[#38BDF8]',
    btnHover: 'hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]',
  },
  mint: {
    pill: 'bg-[#D1FAE5] text-[#047857] ring-1 ring-[#10B981]/25',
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
    <section id="programs" className="bg-[#FFFDF9] py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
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
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    isActive
                      ? 'bg-[#1E293B] text-white shadow-sm'
                      : 'text-[#334155] hover:text-[#1E293B]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Cards Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visiblePrograms.length === 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-2'
          }`}
        >
          {visiblePrograms.map((program) => {
            const accent = PROGRAM_ACCENTS[program.accent];
            return (
              <article
                key={program.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgb(30,41,59,0.05)] ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgb(30,41,59,0.09)]"
              >
                {/* Top subtle gradient accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${accent.topBar}`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E293B]">
                      {program.name}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${accent.pill}`}
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{program.ageGroup}</span>
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-semibold text-[#0284C7]">{program.subtitle}</p>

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
                  <button
                    type="button"
                    onClick={() => handleEnquire(`${program.name} (${program.ageGroup})`)}
                    className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-200 bg-[#FFFDF9] px-5 py-2.5 text-sm font-bold text-[#1E293B] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${accent.btnHover}`}
                  >
                    <span>Enquire for This Program</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
