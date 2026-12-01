import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAMPUS_TOUR_PHOTOS } from './preschoolData';
import { Reveal, ShimmerOverlay, SOFT_SPRING, VIEWPORT_CONFIG } from './MotionPrimitives';

export function CampusTourSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);

  const total = CAMPUS_TOUR_PHOTOS.length;
  const activePhoto = activeIndex !== null ? CAMPUS_TOUR_PHOTOS[activeIndex] : null;

  const showPrev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + total) % total));
  }, [total]);

  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) showPrev();
    else showNext();
  };

  return (
    <section id="campus-tour" className="bg-[#FFFDF9]/90 py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
            Campus Tour
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#334155]">
            Take a glimpse inside BaaMaa’s Boutique Preschool.
          </p>
        </Reveal>

        {/* Clean Responsive Grid: 2 cols mobile/tablet, 3 cols desktop */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {CAMPUS_TOUR_PHOTOS.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${photo.alt}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative block w-full overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3] shadow-sm ring-1 ring-slate-200/80 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </motion.button>
          ))}
        </div>

        {/* Centered CTA Button Below Gallery */}
        <div className="mt-12 flex justify-center">
          <motion.a
            href="#inquiry"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={SOFT_SPRING}
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-8 py-4 text-base font-bold text-[#1E293B] shadow-lg shadow-[#F59E0B]/25 hover:bg-[#D97706] hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
          >
            <ShimmerOverlay />
            <Calendar className="relative z-10 h-5 w-5" aria-hidden="true" />
            <span className="relative z-10">Book a Campus Visit</span>
            <ArrowRight
              className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.a>
        </div>
      </div>

      {/* Full-Screen Click-to-View Lightbox */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePhoto && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveIndex(null)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4 sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={`Campus Tour photo ${activeIndex + 1} of ${total}`}
              >
                <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between z-20 pointer-events-none">
                  <span className="pointer-events-auto rounded-full bg-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white backdrop-blur-md">
                    {activeIndex + 1} / {total}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(null);
                    }}
                    aria-label="Close photo preview"
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1E293B] shadow-lg hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#1E293B] shadow-lg hover:bg-white transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>

                <motion.div
                  key={activePhoto.id}
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-5xl max-h-[82vh] flex items-center justify-center"
                >
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className="max-h-[82vh] max-w-full rounded-2xl object-contain shadow-2xl"
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#1E293B] shadow-lg hover:bg-white transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
