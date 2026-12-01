import storytimeKidsImg from './storytime-kids.jpg';
import { motion } from 'framer-motion';
import { BookOpenCheck, CheckCircle2, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { PHILOSOPHY_PILLARS } from './preschoolData';
import { PLAYFUL_WIGGLE, Reveal, SOFT_SPRING, VIEWPORT_CONFIG } from './MotionPrimitives';

const ICON_MAP = {
  Users,
  Sparkles,
  BookOpenCheck,
  ShieldCheck,
};

const ACCENT_MAP = {
  amber: {
    iconBg: 'bg-[#F59E0B]/15 text-[#D97706]',
    badge: 'bg-[#FEF3C7] text-[#92400E]',
    hoverBorder: 'hover:border-[#F59E0B]/50',
  },
  mint: {
    iconBg: 'bg-[#10B981]/15 text-[#059669]',
    badge: 'bg-[#D1FAE5] text-[#047857]',
    hoverBorder: 'hover:border-[#10B981]/50',
  },
  sky: {
    iconBg: 'bg-[#0284C7]/12 text-[#0284C7]',
    badge: 'bg-[#E0F2FE] text-[#0369A1]',
    hoverBorder: 'hover:border-[#0284C7]/50',
  },
  slate: {
    iconBg: 'bg-[#1E293B]/10 text-[#1E293B]',
    badge: 'bg-slate-100 text-[#1E293B]',
    hoverBorder: 'hover:border-[#1E293B]/35',
  },
};

export function PhilosophySection() {
  return (
    <section id="philosophy" className="bg-white/90 py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#0284C7]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            The BaaMaa’s Difference
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
            Why Visnagar Parents Choose a Boutique Preschool
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#334155] leading-relaxed">
            Thoughtfully designed around childhood rhythms—warmth, patience, tactile learning, and
            visible daily growth without overcrowding or screens.
          </p>
        </Reveal>

        {/* Storytime Illustration Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 rounded-3xl bg-gradient-to-br from-[#FFFDF9] via-[#FFFDF9] to-[#FEF3C7]/35 p-5 sm:p-8 shadow-[0_14px_40px_rgb(30,41,59,0.05)] ring-1 ring-slate-200/80"
        >
          <div className="lg:col-span-5">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={SOFT_SPRING}
              className="relative overflow-hidden rounded-3xl bg-[#FFFDF9] shadow-[0_16px_36px_-10px_rgba(30,41,59,0.14)] ring-1 ring-[#F59E0B]/25"
            >
              <img
                src={storytimeKidsImg}
                alt="Happy toddler reading a colorful ABC storybook on a soft cushion at BaaMaa’s Boutique Preschool"
                className="w-full h-auto aspect-square object-cover block"
                loading="lazy"
                decoding="async"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/45"
                aria-hidden="true"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-bold text-[#92400E]">
              <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
              <span>Screen-Free Reading Culture</span>
            </span>
            <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#1E293B] leading-snug">
              Where Storybooks Replace Screens—Every Single Day
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
              In our cozy reading corners, children curl up on soft cushions with picture books,
              phonics cards, and gentle educator-led storytelling. With only 50 children across the
              entire center, every child’s voice is heard and nurtured at their own unhurried pace.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {['Daily Phonics & Story Circles', 'Co-Signed Reading Trackers', 'Calm 1:8 Care Ratio'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#1E293B] shadow-xs ring-1 ring-slate-200/80"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                    <span>{tag}</span>
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY_PILLARS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            const accent = ACCENT_MAP[item.accent];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03, y: -6, rotate: idx % 2 === 0 ? 0.5 : -0.5 }}
                whileTap={{ scale: 0.99 }}
                className={`group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#FFFDF9] p-6 sm:p-7 shadow-[0_8px_30px_rgb(30,41,59,0.04)] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgb(30,41,59,0.1)] ${accent.hoverBorder}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <motion.div
                      whileHover={PLAYFUL_WIGGLE}
                      whileTap={PLAYFUL_WIGGLE}
                      transition={SOFT_SPRING}
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent.iconBg}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </motion.div>
                    <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${accent.badge}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-[#1E293B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
