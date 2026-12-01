import { motion } from 'framer-motion';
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
import { HeroStorybookScene } from './HeroStorybookScene';
import { ShimmerOverlay, SOFT_SPRING } from './MotionPrimitives';

const TRUST_PILLARS = [
  { label: '50-Student Boutique Cap', icon: Users, color: 'text-[#F59E0B]' },
  { label: '100% Screen-Free Learning', icon: MonitorOff, color: 'text-[#10B981]' },
  { label: 'Safe & Monitored Campus', icon: ShieldCheck, color: 'text-[#0284C7]' },
];

const SHOWCASE_PILLARS = [
  {
    title: 'Play-Way Learning',
    tag: 'Tactile & Joyful',
    icon: Sparkles,
    iconStyle: 'bg-[#F59E0B]/15 text-[#D97706]',
    tagStyle: 'bg-[#FEF3C7] text-[#92400E]',
  },
  {
    title: 'Curated Toy Library',
    tag: 'Cognitive Play',
    icon: Puzzle,
    iconStyle: 'bg-[#0284C7]/12 text-[#0284C7]',
    tagStyle: 'bg-[#E0F2FE] text-[#0369A1]',
  },
  {
    title: 'Parent-Teacher Loop',
    tag: 'Daily Updates',
    icon: BookOpen,
    iconStyle: 'bg-[#10B981]/15 text-[#059669]',
    tagStyle: 'bg-[#D1FAE5] text-[#047857]',
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFFDF9] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle decorative background blobs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F59E0B]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#0284C7]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-left"
          >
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
                  <motion.path
                    d="M3 9C55 2.5 145 2.5 217 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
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
              <motion.a
                href="#inquiry"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SOFT_SPRING}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-7 py-4 text-base font-bold text-[#1E293B] shadow-lg shadow-[#F59E0B]/25 hover:bg-[#D97706] hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
              >
                <ShimmerOverlay />
                <Calendar className="relative z-10 h-5 w-5" aria-hidden="true" />
                <span className="relative z-10">Schedule a Campus Tour</span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#programs"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={SOFT_SPRING}
                className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1E293B]/15 bg-white px-7 py-3.5 text-base font-bold text-[#1E293B] shadow-sm hover:border-[#0284C7] hover:text-[#0284C7] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
              >
                <span>Explore Programs</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>
            </div>

            {/* 3 Trust Pillars */}
            <div className="mt-9 pt-7 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {TRUST_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.25 + idx * 0.08 }}
                    whileHover={{ y: -2 }}
                    className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-sm ring-1 ring-slate-200/70"
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${pillar.color}`} aria-hidden="true" />
                    <span className="text-xs sm:text-[13px] font-semibold text-[#1E293B] leading-tight">
                      {pillar.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Interactive Animated Storybook Scene + Key Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF9] to-[#F0F9FF] p-4 sm:p-6 shadow-[0_24px_60px_-15px_rgba(30,41,59,0.12)] ring-1 ring-slate-200/80">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                      Sanskruti S-Square • Visnagar
                    </p>
                    <h2 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-[#1E293B]">
                      Inside a Calm, Joyful Day
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3 py-1.5 text-xs font-bold text-[#047857]">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                    Ages 1.5 – 10 Yrs
                  </span>
                </div>

                {/* Custom Interactive SVG Vector Storybook Scene */}
                <HeroStorybookScene />

                {/* 3 Compact Pillar Highlights */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SHOWCASE_PILLARS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        whileHover={{ y: -3, scale: 1.02 }}
                        transition={SOFT_SPRING}
                        className="flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-1.5 rounded-2xl bg-white p-3 shadow-xs ring-1 ring-slate-200/80"
                      >
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-xs font-bold text-[#1E293B] truncate">
                            {item.title}
                          </h3>
                          <span
                            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${item.tagStyle}`}
                          >
                            {item.tag}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom Visual Footer Strip */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#1E293B] px-4 py-3 text-white">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-semibold">
                      Personal attention in every batch
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#FDE68A]">50 Seats Max</span>
                </div>
              </div>

              {/* Floating Editorial Badges (Desktop/Tablet) */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -top-4 -right-3 items-center gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-lg ring-1 ring-slate-200/80"
              >
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#1E293B]">100% Screen-Free Zone</span>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -bottom-4 -left-3 items-center gap-2 rounded-2xl bg-[#FEF3C7] px-4 py-2.5 shadow-lg ring-1 ring-[#F59E0B]/40"
              >
                <Users className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#92400E]">1:8 Caring Educator Ratio</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
