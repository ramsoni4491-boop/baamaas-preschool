import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from './preschoolData';
import { Reveal, VIEWPORT_CONFIG } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white/90 py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Parent Questions Answered</span>
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#334155]">
            Everything Visnagar parents ask before booking their first campus tour.
          </p>
        </Reveal>

        <div className="mt-10 space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#0284C7]/35 bg-[#FFFDF9] shadow-sm'
                    : 'border-slate-200/80 bg-[#FFFDF9]/60 hover:border-slate-300'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#1E293B]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-[#0284C7] text-white'
                          : 'bg-slate-100 text-[#1E293B]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
