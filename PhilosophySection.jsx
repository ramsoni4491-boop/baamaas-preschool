import { BookOpenCheck, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { PHILOSOPHY_PILLARS } from './preschoolData';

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
    <section id="philosophy" className="bg-white py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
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
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY_PILLARS.map((item) => {
            const Icon = ICON_MAP[item.iconName];
            const accent = ACCENT_MAP[item.accent];

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#FFFDF9] p-6 sm:p-7 shadow-[0_8px_30px_rgb(30,41,59,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(30,41,59,0.08)] ${accent.hoverBorder}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${accent.iconBg}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${accent.badge}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-[#1E293B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
