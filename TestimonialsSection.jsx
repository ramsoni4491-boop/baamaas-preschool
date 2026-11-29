import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from './preschoolData';

export function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-[#FFFDF9] py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#F59E0B]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#92400E]">
            Trusted by Visnagar Families
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
            Warm Words from Happy Parents
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#334155]">
            Real stories of speech confidence, joyful mornings, and screen-free childhood habits.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 shadow-[0_10px_32px_rgb(30,41,59,0.05)] ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(30,41,59,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 text-[#F59E0B] fill-[#F59E0B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#0284C7]/25" aria-hidden="true" />
                </div>

                <blockquote className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="font-display text-base font-bold text-[#1E293B]">
                  {review.parentName}
                </p>
                <p className="text-xs font-semibold text-[#0284C7] mt-0.5">{review.childDetail}</p>
                <p className="text-xs text-slate-500 mt-0.5">{review.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
