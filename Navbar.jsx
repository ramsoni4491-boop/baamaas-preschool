import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Menu, X } from 'lucide-react';
import { NAV_LINKS } from './preschoolData';
import { BrandMark } from './BrandMark';
import { ShimmerOverlay, SOFT_SPRING } from './MotionPrimitives';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF9]/90 backdrop-blur-md shadow-[0_8px_30px_rgb(30,41,59,0.06)] border-b border-slate-200/70'
          : 'bg-[#FFFDF9]/80 backdrop-blur-md border-b border-slate-200/50'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-3 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
          >
            <BrandMark className="h-11 w-11 sm:h-12 sm:w-12 shrink-0" />
            <div className="min-w-0">
              <span className="block font-display text-base sm:text-lg font-extrabold tracking-tight text-[#1E293B] truncate">
                BaaMaa’s Boutique Preschool
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-[#334155]/80 truncate">
                Child Development &amp; Early Learning Center
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#334155] hover:text-[#0284C7] transition-colors duration-200 rounded-lg px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#inquiry"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={SOFT_SPRING}
              className="relative overflow-hidden hidden sm:inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#1E293B] shadow-sm shadow-[#F59E0B]/25 hover:bg-[#D97706] hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
            >
              <ShimmerOverlay />
              <Calendar className="relative z-10 h-4 w-4" aria-hidden="true" />
              <span className="relative z-10">Book a Campus Visit</span>
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center rounded-2xl border border-slate-200 bg-white p-2.5 text-[#1E293B] shadow-sm hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden border-t border-slate-200/80 bg-[#FFFDF9]/95 backdrop-blur-lg shadow-xl"
          >
            <nav className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-[#1E293B] hover:bg-[#0284C7]/10 hover:text-[#0284C7] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-1 border-t border-slate-200/70">
                <a
                  href="#inquiry"
                  onClick={handleNavClick}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F59E0B] px-5 py-3.5 text-base font-bold text-[#1E293B] shadow-md shadow-[#F59E0B]/20 hover:bg-[#D97706] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Campus Visit</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
