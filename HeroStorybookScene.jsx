import heroKidsImg from './hero-kids.jpg';
import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const CONFETTI_COLORS = ['#F59E0B', '#0284C7', '#10B981', '#F43F5E', '#8B5CF6', '#FBBF24'];

const CONFETTI_VECTORS = [
  { x: -32, y: -34, r: -45 },
  { x: 0, y: -44, r: 20 },
  { x: 32, y: -32, r: 50 },
  { x: -38, y: 8, r: -75 },
  { x: 38, y: 10, r: 75 },
  { x: -22, y: 34, r: -30 },
  { x: 24, y: 34, r: 35 },
];

function ConfettiStarBurst({ burstKey }) {
  return (
    <AnimatePresence>
      {burstKey > 0 && (
        <span
          key={burstKey}
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-30"
          aria-hidden="true"
        >
          {CONFETTI_VECTORS.map((vec, idx) => (
            <motion.svg
              key={idx}
              viewBox="0 0 16 16"
              className="absolute h-3.5 w-3.5"
              initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
              animate={{
                x: vec.x,
                y: vec.y,
                scale: [0.4, 1.2, 0.7],
                opacity: [1, 1, 0],
                rotate: vec.r,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <path
                d="M8 1L9.9 5.5L14.8 5.9L11.1 9.1L12.2 13.9L8 11.4L3.8 13.9L4.9 9.1L1.2 5.9L6.1 5.5L8 1Z"
                fill={CONFETTI_COLORS[idx % CONFETTI_COLORS.length]}
              />
            </motion.svg>
          ))}
        </span>
      )}
    </AnimatePresence>
  );
}

export function HeroStorybookScene() {
  const [bursts, setBursts] = useState({});
  const [heroBounceCount, setHeroBounceCount] = useState(0);
  const [activeCaption, setActiveCaption] = useState(
    'Click the centerpiece or floating badges to play!'
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const stageX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const stageY = useTransform(smoothY, [-1, 1], [-4, 4]);
  const badgeX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const badgeY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const triggerToy = (id, caption) => {
    setBursts((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setActiveCaption(caption);
  };

  const handleHeroClick = () => {
    setHeroBounceCount((c) => c + 1);
    triggerToy('hero', 'Joyful Play-Way Discovery at BaaMaa’s!');
  };

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#FFF7E6] via-[#FFFDF9] to-[#FEF3C7]/45 ring-1 ring-slate-200/80 select-none"
    >
      {/* Top Interactive Floating Badges (framed cleanly near top corners) */}
      <motion.div
        style={{ x: badgeX, y: badgeY }}
        className="absolute top-3 left-3 z-20 flex items-center gap-2"
      >
        <motion.button
          type="button"
          onClick={() => triggerToy('star', 'Sparkle Star! Curiosity shines bright.')}
          animate={{ y: [-5, 5, -5], rotate: [-4, 6, -4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.15, rotate: 18 }}
          whileTap={{ scale: 0.85, rotate: 180 }}
          aria-label="Play with twinkling star"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-[#F59E0B]/40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <ConfettiStarBurst burstKey={bursts.star || 0} />
          <svg viewBox="0 0 28 28" className="h-5 w-5" aria-hidden="true">
            <path
              d="M14 2.5L17.2 9.8L25.1 10.6L19.1 15.8L20.9 23.5L14 19.4L7.1 23.5L8.9 15.8L2.9 10.6L10.8 9.8L14 2.5Z"
              fill="#F59E0B"
              stroke="#D97706"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => triggerToy('abc', 'ABC Phonics Magic! Daily joyful reading.')}
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          whileHover={{ scale: 1.12, rotate: -6 }}
          whileTap={{ scale: 0.88, rotate: 12 }}
          aria-label="Play with ABC badge"
          className="relative rounded-full bg-[#FEF3C7]/95 px-2.5 py-1 text-xs font-extrabold tracking-wide text-[#92400E] shadow-sm ring-1 ring-[#F59E0B]/40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <ConfettiStarBurst burstKey={bursts.abc || 0} />
          ABC
        </motion.button>
      </motion.div>

      <motion.div
        style={{ x: badgeX, y: badgeY }}
        className="absolute top-3 right-3 z-20 flex items-center gap-2"
      >
        <motion.button
          type="button"
          onClick={() => triggerToy('num', '123 Counting Fun! Hands-on Montessori numeracy.')}
          animate={{ y: [6, -6, 6] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          whileHover={{ scale: 1.12, rotate: 6 }}
          whileTap={{ scale: 0.88, rotate: -12 }}
          aria-label="Play with 123 badge"
          className="relative rounded-full bg-[#E0F2FE]/95 px-2.5 py-1 text-xs font-extrabold tracking-wide text-[#0369A1] shadow-sm ring-1 ring-[#0284C7]/35 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <ConfettiStarBurst burstKey={bursts.num || 0} />
          123
        </motion.button>

        <motion.button
          type="button"
          onClick={() => triggerToy('music', 'Rhyme & Rhythm! Joyful morning circle songs.')}
          animate={{ y: [-5, 5, -5], rotate: [-5, 5, -5] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          whileHover={{ scale: 1.15, rotate: 12 }}
          whileTap={{ scale: 0.85, rotate: 360 }}
          aria-label="Play with music note badge"
          className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#D1FAE5]/95 text-sm font-extrabold text-[#047857] shadow-sm ring-1 ring-[#10B981]/35 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
        >
          <ConfettiStarBurst burstKey={bursts.music || 0} />♪
        </motion.button>
      </motion.div>

      {/* Bottom Corner Floating Toys */}
      <motion.div
        style={{ x: badgeX, y: badgeY }}
        className="absolute bottom-12 left-3 z-20"
      >
        <motion.button
          type="button"
          onClick={() => triggerToy('plane', 'Paper Plane Takeoff! Imagination takes flight.')}
          animate={{ y: [-5, 5, -5], rotate: [-4, 4, -4] }}
          transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.16, x: 5, y: -4 }}
          whileTap={{ scale: 0.85, rotate: -25 }}
          aria-label="Play with paper airplane"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-[#0284C7]/35 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <ConfettiStarBurst burstKey={bursts.plane || 0} />
          <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
            <path d="M4 15L28 5L20 27L14.5 18.5L4 15Z" fill="#0284C7" />
            <path d="M28 5L14.5 18.5L17.2 23.2L28 5Z" fill="#38BDF8" />
          </svg>
        </motion.button>
      </motion.div>

      <motion.div
        style={{ x: badgeX, y: badgeY }}
        className="absolute bottom-12 right-3 z-20"
      >
        <motion.button
          type="button"
          onClick={() => triggerToy('train', 'Choo-Choo Train! Screen-free toy library fun.')}
          animate={{ y: [4, -5, 4] }}
          transition={{ duration: 5.3, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.14, x: -4 }}
          whileTap={{ scale: 0.86, rotate: 8 }}
          aria-label="Play with wooden toy train"
          className="relative flex items-center gap-1 rounded-2xl bg-white/90 px-2.5 py-1.5 shadow-sm ring-1 ring-[#0284C7]/35 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <ConfettiStarBurst burstKey={bursts.train || 0} />
          <svg viewBox="0 0 36 24" className="h-4 w-7" aria-hidden="true">
            <rect x="3" y="9" width="13" height="9" rx="2" fill="#0284C7" />
            <rect x="17" y="6" width="12" height="12" rx="2" fill="#F59E0B" />
            <rect x="20" y="8.5" width="6" height="4.5" rx="1" fill="#FFFDF9" />
            <rect x="6" y="4.5" width="4" height="5" rx="1" fill="#1E293B" />
            <circle cx="8" cy="19.5" r="2.8" fill="#1E293B" />
            <circle cx="15" cy="19.5" r="2.8" fill="#1E293B" />
            <circle cx="24.5" cy="19.5" r="2.8" fill="#1E293B" />
          </svg>
        </motion.button>
      </motion.div>

      {/* Centerpiece Illustration: hero-kids with continuous y: [-8, 8] float + spring bounce on click */}
      <div className="relative px-3 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
        <motion.div style={{ x: stageX, y: stageY }}>
          <motion.button
            type="button"
            onClick={handleHeroClick}
            aria-label="Interactive children playing illustration — click for a playful bounce"
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.94 }}
            className="relative block w-full overflow-hidden rounded-2xl shadow-[0_18px_40px_-12px_rgba(30,41,59,0.18)] ring-1 ring-[#F59E0B]/25 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <ConfettiStarBurst burstKey={bursts.hero || 0} />
            <motion.div
              key={heroBounceCount}
              initial={heroBounceCount > 0 ? { scale: 0.92, rotate: -1.5 } : false}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 14 }}
            >
              <img
                src={heroKidsImg}
                alt="Happy young children playing and building wooden blocks together at BaaMaa’s Boutique Preschool"
                className="w-full h-auto aspect-[16/9] object-cover block"
                loading="eager"
                decoding="async"
              />
            </motion.div>
            {/* Soft warm-ivory edge vignette so it blends naturally */}
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/40"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom Interactive Prompt Bar */}
      <div className="flex items-center justify-between gap-2 bg-white/95 px-4 py-2.5 border-t border-slate-200/70">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="h-3.5 w-3.5 text-[#F59E0B] shrink-0" aria-hidden="true" />
          <p className="text-xs font-semibold text-[#1E293B] truncate" aria-live="polite">
            {activeCaption}
          </p>
        </div>
        <span className="hidden sm:inline-block shrink-0 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-bold text-[#92400E]">
          Tap to Bounce
        </span>
      </div>
    </div>
  );
}
