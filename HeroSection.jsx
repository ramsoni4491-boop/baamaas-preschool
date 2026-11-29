import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Heart,
  MonitorOff,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';

const TRUST_PILLARS = [
  { label: '50-Student Boutique Cap', icon: Users, color: 'text-[#F59E0B]' },
  { label: '100% Screen-Free Learning', icon: MonitorOff, color: 'text-[#10B981]' },
  { label: 'Safe & Monitored Campus', icon: ShieldCheck, color: 'text-[#0284C7]' },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFFDF9] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Soft decorative background blobs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F59E0B]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#0284C7]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/15 px-4 py-2 text-xs sm:text-sm font-bold text-[#92400E] ring-1 ring-[#F59E0B]/35 mb-6">
              <Sparkles className="h-4 w-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
              <span>Admissions Open for 2027–28 • Strictly Limited to 50 Children</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.15rem] font-extrabold tracking-tight text-[#1E293B] leading-[1.15]">
              Where Little Minds Grow Through{' '}
              <span className="relative inline-block text-[#0284C7]">
                Joy, Curiosity
                <svg
                  viewBox="0 0 220 12"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#F59E0B]"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9C55 2.5 145 2.5 217 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              &amp; Care.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#334155] max-w-xl">
              A boutique, screen-free early learning center in Visnagar blending play-way
              discovery, structured daily reading, and personalized attention for every child.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-7 py-4 text-base font-bold text-[#1E293B] shadow-lg shadow-[#F59E0B]/25 hover:bg-[#D97706] hover:text-white transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                <Calendar className="h-5 w-5" aria-hidden="true" />
                <span>Schedule a Campus Tour</span>
              </a>

              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1E293B]/15 bg-white px-7 py-3.5 text-base font-bold text-[#1E293B] shadow-sm hover:border-[#0284C7] hover:text-[#0284C7] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* 3 Trust Pillars */}
            <div className="mt-9 pt-7 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {TRUST_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-sm ring-1 ring-slate-200/70"
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${pillar.color}`} aria-hidden="true" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#1E293B] leading-tight">
                      {pillar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Custom Editorial Showcase Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Boutique Showcase Container */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF9] to-[#F0F9FF] p-5 sm:p-8 shadow-[0_24px_60px_-15px_rgba(30,41,59,0.12)] ring-1 ring-slate-200/80">
                {/* Top Card Header */}
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-slate-200/70">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                      Sanskruti S-Square • Visnagar
                    </p>
                    <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#1E293B]">
                      Inside a Calm, Joyful Day
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3 py-1.5 text-xs font-bold text-[#047857]">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                    Ages 1.5 – 10 Yrs
                  </span>
                </div>

                {/* Illustrated CSS Feature Cards */}
                <div className="mt-6 space-y-4">
                  {/* Card 1: Play-Way Learning */}
                  <div className="group rounded-2xl bg-white p-4 sm:p-5 shadow-sm ring-1 ring-slate-200/80 hover:ring-[#F59E0B]/50 hover:shadow-md transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#D97706] group-hover:scale-105 transition-transform">
                        <Sparkles className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-[#1E293B]">
                            Play-Way Learning
                          </h3>
                          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">
                            Tactile &amp; Joyful
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                          Montessori sorting trays, phonics storytelling, and sensory circles that
                          spark natural curiosity.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Curated Toy Library */}
                  <div className="group rounded-2xl bg-white p-4 sm:p-5 shadow-sm ring-1 ring-slate-200/80 hover:ring-[#0284C7]/50 hover:shadow-md transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0284C7]/12 text-[#0284C7] group-hover:scale-105 transition-transform">
                        <Puzzle className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-[#1E293B]">
                            Curated Toy Library
                          </h3>
                          <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-bold text-[#0369A1]">
                            Cognitive Play
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                          Age-graded wooden puzzles, logic games, and picture books children love
                          exploring at school and home.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Parent-Teacher Daily Loop */}
                  <div className="group rounded-2xl bg-white p-4 sm:p-5 shadow-sm ring-1 ring-slate-200/80 hover:ring-[#10B981]/50 hover:shadow-md transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#059669] group-hover:scale-105 transition-transform">
                        <BookOpen className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-[#1E293B]">
                            Parent-Teacher Daily Loop
                          </h3>
                          <span className="rounded-full bg-[#D1FAE5] px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
                            Co-Signed Habits
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                          Daily reading &amp; worksheet logs shared with parents so every small win
                          is celebrated together.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Visual Footer Strip */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#1E293B] px-4 py-3.5 text-white">
                  <div className="flex items-center gap-2.5">
                    <Heart className="h-4 w-4 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-semibold">
                      Personal attention in every single batch
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#FDE68A]">50 Seats Max</span>
                </div>
              </div>

              {/* Floating Badge 1 (Top Right on sm+) */}
              <div className="hidden sm:flex animate-float-slow absolute -top-4 -right-3 items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-lg ring-1 ring-slate-200/80">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#1E293B]">100% Screen-Free Zone</span>
              </div>

              {/* Floating Badge 2 (Bottom Left on sm+) */}
              <div className="hidden sm:flex animate-float-gentle absolute -bottom-4 -left-3 items-center gap-2 rounded-2xl bg-[#FEF3C7] px-4 py-2.5 shadow-lg ring-1 ring-[#F59E0B]/40">
                <Users className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#92400E]">1:8 Caring Educator Ratio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
