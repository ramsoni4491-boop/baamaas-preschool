import { motion, useScroll, useTransform } from 'framer-motion';

function PastelCloud({ className = '' }) {
  return (
    <svg viewBox="0 0 120 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 52H96C106 52 114 44.5 114 35C114 26.2 107.2 19 98.5 18.2C95.4 8.2 86.1 1 75 1C63.6 1 54.1 8.6 51.3 19C49.3 18.2 47.1 17.8 44.8 17.8C35.5 17.8 28 25.3 28 34.6C28 35.1 28 35.6 28.1 36.1C20.1 37.2 14 44 14 52H28Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PastelStar({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 3L24.6 13.7L36.2 14.8L27.5 22.5L30.1 33.9L20 27.9L9.9 33.9L12.5 22.5L3.8 14.8L15.4 13.7L20 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PastelLeaf({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 38C10 21 21 10 38 10C38 27 27 38 10 38Z"
        fill="currentColor"
      />
      <path
        d="M11 37L31 17"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();
  const driftSlow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const driftReverse = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const driftMid = useTransform(scrollYProgress, [0, 1], [0, -85]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top-left cloud */}
      <motion.div
        style={{ y: driftSlow }}
        animate={{ x: [0, 12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-28 -left-6 text-[#0284C7]/[0.07]"
      >
        <PastelCloud className="h-20 w-36 sm:h-24 sm:w-44" />
      </motion.div>

      {/* Upper-right soft star */}
      <motion.div
        style={{ y: driftReverse }}
        animate={{ rotate: [0, 14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[22%] right-3 sm:right-10 text-[#F59E0B]/[0.14]"
      >
        <PastelStar className="h-9 w-9 sm:h-12 sm:w-12" />
      </motion.div>

      {/* Mid-left leaf */}
      <motion.div
        style={{ y: driftMid }}
        animate={{ rotate: [-6, 8, -6] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute top-[46%] left-5 text-[#10B981]/[0.12]"
      >
        <PastelLeaf className="h-12 w-12" />
      </motion.div>

      {/* Mid-right soft circle & cloud */}
      <motion.div
        style={{ y: driftSlow }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute top-[62%] right-6 text-[#0284C7]/[0.08]"
      >
        <PastelCloud className="h-20 w-36" />
      </motion.div>

      {/* Lower-left soft circle */}
      <motion.div
        style={{ y: driftReverse }}
        className="absolute bottom-[18%] -left-10 h-32 w-32 rounded-full bg-[#F59E0B]/[0.06]"
      />

      {/* Lower-right star */}
      <motion.div
        style={{ y: driftMid }}
        animate={{ rotate: [0, -16, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[12%] right-4 sm:right-12 text-[#10B981]/[0.13]"
      >
        <PastelStar className="h-8 w-8 sm:h-10 sm:w-10" />
      </motion.div>
    </div>
  );
}
