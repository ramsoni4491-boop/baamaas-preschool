import logoImg from './logo.png';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const GOLDEN_SPARKLES = [
  { x: -160, y: -110, delay: 0.02, size: 18, color: '#F59E0B' },
  { x: -95, y: -175, delay: 0.05, size: 14, color: '#0284C7' },
  { x: 0, y: -195, delay: 0.0, size: 20, color: '#FBBF24' },
  { x: 105, y: -170, delay: 0.06, size: 15, color: '#10B981' },
  { x: 165, y: -105, delay: 0.03, size: 18, color: '#F59E0B' },
  { x: -190, y: 10, delay: 0.04, size: 16, color: '#10B981' },
  { x: 190, y: 15, delay: 0.05, size: 16, color: '#0284C7' },
  { x: -155, y: 120, delay: 0.07, size: 15, color: '#FBBF24' },
  { x: -75, y: 175, delay: 0.03, size: 18, color: '#F59E0B' },
  { x: 75, y: 175, delay: 0.04, size: 14, color: '#F43F5E' },
  { x: 160, y: 115, delay: 0.06, size: 18, color: '#F59E0B' },
  { x: 0, y: 195, delay: 0.02, size: 16, color: '#0284C7' },
];

const AMBIENT_STARS = [
  { top: '14%', left: '16%', size: 22, color: '#F59E0B', delay: 0 },
  { top: '20%', right: '18%', size: 18, color: '#0284C7', delay: 0.6 },
  { top: '34%', left: '10%', size: 15, color: '#10B981', delay: 1.1 },
  { top: '32%', right: '11%', size: 20, color: '#F59E0B', delay: 0.3 },
  { bottom: '24%', left: '15%', size: 20, color: '#0284C7', delay: 0.9 },
  { bottom: '22%', right: '16%', size: 16, color: '#10B981', delay: 0.4 },
];

function CloudShape({ className = '' }) {
  return (
    <svg viewBox="0 0 180 96" fill="none" className={className} aria-hidden="true">
      <path
        d="M36 82H148C163 82 174 71 174 57C174 44.2 164.2 33.7 151.6 32.5C147 17.5 133 6.5 116.5 6.5C99.5 6.5 85.2 18 81 33.5C78 32.2 74.6 31.5 71 31.5C57 31.5 45.5 43 45.5 57C45.5 57.8 45.5 58.6 45.6 59.3C33.8 61 25 70.5 25 82H36Z"
        fill="currentColor"
      />
    </svg>
  );
}

function StarSvg({ size = 18, color = '#F59E0B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 1.5L14.9 8.4L22.3 9.1L16.7 14L18.4 21.3L12 17.5L5.6 21.3L7.3 14L1.7 9.1L9.1 8.4L12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export function StorybookPortalSplash({ onEnterStart, onComplete }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleEnter = () => {
    if (isOpening) return;
    setIsOpening(true);
    if (onEnterStart) onEnterStart();
  };

  useEffect(() => {
    if (!isOpening) return undefined;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isOpening, onComplete]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to BaaMaa’s Boutique Preschool"
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1 }}
      transition={{ duration: 0.45, delay: isOpening ? 0.45 : 0, ease: 'easeOut' }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#FFFDF9] px-6 select-none ${
        isOpening ? 'pointer-events-none' : ''
      }`}
    >
      {/* Center Warm Radial Marigold-Amber & Sky-Blue Glow */}
      <motion.div
        aria-hidden="true"
        animate={isOpening ? { scale: 1.8, opacity: 0 } : { scale: [1, 1.08, 1], opacity: 1 }}
        transition={
          isOpening
            ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
            : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.22)_0%,rgba(2,132,199,0.14)_48%,rgba(255,253,249,0)_74%)] blur-xl" />
      </motion.div>

      {/* Soft Drifting Pastel Clouds (Part Left & Right on Entry) */}
      <motion.div
        aria-hidden="true"
        animate={
          isOpening
            ? { x: '-45vw', opacity: 0 }
            : { x: [-8, 10, -8], y: [-4, 4, -4] }
        }
        transition={
          isOpening
            ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
            : { duration: 8, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute top-[12%] -left-6 sm:left-[6%] text-[#0284C7]/15"
      >
        <CloudShape className="w-40 sm:w-56 h-auto" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          isOpening
            ? { x: '-45vw', opacity: 0 }
            : { x: [6, -10, 6], y: [3, -5, 3] }
        }
        transition={
          isOpening
            ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
            : { duration: 9.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute bottom-[16%] -left-8 sm:left-[10%] text-[#FEF3C7]"
      >
        <CloudShape className="w-36 sm:w-48 h-auto drop-shadow-xs" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          isOpening
            ? { x: '45vw', opacity: 0 }
            : { x: [10, -8, 10], y: [-5, 4, -5] }
        }
        transition={
          isOpening
            ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
            : { duration: 8.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute top-[16%] -right-6 sm:right-[7%] text-[#D1FAE5]"
      >
        <CloudShape className="w-36 sm:w-52 h-auto" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          isOpening
            ? { x: '45vw', opacity: 0 }
            : { x: [-8, 10, -8], y: [4, -4, 4] }
        }
        transition={
          isOpening
            ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
            : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute bottom-[18%] -right-8 sm:right-[9%] text-[#0284C7]/12"
      >
        <CloudShape className="w-40 sm:w-56 h-auto" />
      </motion.div>

      {/* Gentle Twinkling Stars */}
      {AMBIENT_STARS.map((star, idx) => (
        <motion.div
          key={idx}
          aria-hidden="true"
          style={{
            top: star.top,
            bottom: star.bottom,
            left: star.left,
            right: star.right,
          }}
          animate={
            isOpening
              ? { scale: 0, opacity: 0 }
              : { scale: [0.85, 1.2, 0.85], opacity: [0.45, 0.95, 0.45] }
          }
          transition={
            isOpening
              ? { duration: 0.35 }
              : { duration: 3.4, repeat: Infinity, delay: star.delay, ease: 'easeInOut' }
          }
          className="pointer-events-none absolute"
        >
          <StarSvg size={star.size} color={star.color} />
        </motion.div>
      ))}

      {/* Centerpiece Portal */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        <div className="relative flex items-center justify-center">
          {/* Idle Pulsing Pastel Ring */}
          {!isOpening && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.18, 1], opacity: [0.6, 0.15, 0.6] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute h-44 w-44 sm:h-52 sm:w-52 rounded-full ring-4 ring-[#F59E0B]/40 bg-[#0284C7]/5"
            />
          )}

          {/* Concentric Portal Burst Rings on Click/Tap */}
          {isOpening && (
            <>
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{ scale: 3.1, opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-40 w-40 sm:h-48 sm:w-48 rounded-full border-4 border-[#F59E0B]"
              />
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.85, opacity: 0.75 }}
                animate={{ scale: 2.6, opacity: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-40 w-40 sm:h-48 sm:w-48 rounded-full border-4 border-[#0284C7]"
              />
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.8, opacity: 0.7 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute h-40 w-40 sm:h-48 sm:w-48 rounded-full border-4 border-[#10B981]"
              />

              {/* Golden Sparkles Bursting Outward */}
              {GOLDEN_SPARKLES.map((sparkle, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                  animate={{
                    x: sparkle.x,
                    y: sparkle.y,
                    scale: [0.5, 1.25, 0.6],
                    opacity: [1, 1, 0],
                    rotate: idx % 2 === 0 ? 90 : -90,
                  }}
                  transition={{ duration: 0.82, delay: sparkle.delay, ease: 'easeOut' }}
                  className="pointer-events-none absolute"
                >
                  <StarSvg size={sparkle.size} color={sparkle.color} />
                </motion.span>
              ))}
            </>
          )}

          {/* Interactive Logo Medallion */}
          <motion.button
            type="button"
            onClick={handleEnter}
            aria-label="Tap Logo to Step Inside BaaMaa’s World"
            animate={
              isOpening
                ? { scale: 2.4, opacity: 0 }
                : { y: [-6, 6, -6], scale: 1, opacity: 1 }
            }
            transition={
              isOpening
                ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                : { y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' } }
            }
            whileHover={isOpening ? undefined : { scale: 1.06 }}
            whileTap={isOpening ? undefined : { scale: 0.94 }}
            className="relative z-10 flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-full bg-[#F5F5F5] p-4 shadow-[0_22px_50px_-10px_rgba(30,41,59,0.18)] ring-4 ring-white cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B]"
          >
            <img
              src={logoImg}
              alt="BaaMaa’s Boutique Preschool logo"
              className="h-full w-full object-contain"
            />
          </motion.button>
        </div>

        {/* Friendly Animated Prompt */}
        <motion.button
          type="button"
          onClick={handleEnter}
          animate={
            isOpening
              ? { opacity: 0, y: 12 }
              : { opacity: [0.85, 1, 0.85], y: 0 }
          }
          transition={
            isOpening
              ? { duration: 0.35 }
              : { opacity: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }
          }
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 shadow-sm ring-1 ring-[#F59E0B]/35 cursor-pointer hover:bg-[#FEF3C7]/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <Sparkles className="h-4 w-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
          <span className="font-display text-sm sm:text-base font-extrabold text-[#1E293B]">
            Tap Logo to Step Inside BaaMaa’s World ✨
          </span>
        </motion.button>

        <motion.p
          animate={{ opacity: isOpening ? 0 : 0.8 }}
          transition={{ duration: 0.3 }}
          className="mt-2.5 text-xs font-medium text-[#334155]"
        >
          A Screen-Free Early Learning Center • Visnagar
        </motion.p>
      </div>

      {/* Bottom Corner Skip Intro Link */}
      <motion.button
        type="button"
        onClick={handleEnter}
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 z-20 rounded-full px-4 py-2 text-xs sm:text-sm font-bold text-[#334155] hover:text-[#0284C7] hover:bg-white/80 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
      >
        Skip Intro →
      </motion.button>
    </motion.div>
  );
}
