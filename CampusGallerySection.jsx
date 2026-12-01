import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Expand, X } from 'lucide-react';
import { CAMPUS_GALLERY } from './preschoolData';
import { Reveal, SOFT_SPRING, VIEWPORT_CONFIG } from './MotionPrimitives';

const GALLERY_FILTERS = ['All Photos', 'Classrooms', 'Play & Art', 'After-School'];

export function CampusGallerySection() {
  const [activeFilter, setActiveFilter] = useState('All Photos');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const visiblePhotos =
    activeFilter === 'All Photos'
      ? CAMPUS_GALLERY
      : CAMPUS_GALLERY.filter((item) => item.category === activeFilter);

  return (
    <section id="facilities" className="bg-white/95 py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Real Glimpses from Visnagar</span>
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
              Our Campus &amp; Facilities
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#334155]">
              Step inside our sunlit classrooms, colorful play zones, art tables, and calm
              after-school learning spaces at Sanskruti S-Square.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Campus photo categories"
            className="inline-flex flex-wrap self-start md:self-auto gap-1.5 rounded-2xl sm:rounded-full bg-[#FFFDF9] p-1.5 shadow-xs ring-1 ring-slate-200/80"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                    isActive ? 'text-white' : 'text-[#334155] hover:text-[#1E293B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={SOFT_SPRING}
                      className="absolute inset-0 rounded-full bg-[#1E293B] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Responsive Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-[#FFFDF9] p-3 shadow-[0_10px_30px_rgb(30,41,59,0.05)] ring-1 ring-slate-200/80 transition-shadow duration-300 hover:shadow-[0_18px_42px_rgb(30,41,59,0.1)]"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                aria-label={`View larger photo: ${photo.caption}`}
                className="relative block w-full overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className={`h-full w-full object-cover ${photo.objectPosition} transition-transform duration-500 ease-out group-hover:scale-105`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="pointer-events-none absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1E293B] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="mt-3 px-1.5 pb-1 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#1E293B] leading-snug">
                  {photo.caption}
                </span>
                <span className="shrink-0 rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-bold text-[#0369A1]">
                  {photo.category}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (portaled above sticky header) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxPhoto && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxPhoto(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-4"
                role="dialog"
                aria-modal="true"
                aria-label={lightboxPhoto.caption}
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={SOFT_SPRING}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-4xl w-full overflow-hidden rounded-3xl bg-white p-3 sm:p-4 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(null)}
                    aria-label="Close facility photo preview"
                    className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1E293B] shadow-md hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <img
                    src={lightboxPhoto.src}
                    alt={lightboxPhoto.caption}
                    className="max-h-[75vh] w-full rounded-2xl object-contain bg-slate-50"
                  />
                  <p className="mt-3 px-2 pb-1 text-center font-display text-base font-bold text-[#1E293B]">
                    {lightboxPhoto.caption}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
