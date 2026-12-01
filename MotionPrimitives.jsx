import { motion } from 'framer-motion';

export const VIEWPORT_CONFIG = { once: true, amount: 0.15 };

export const SOFT_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 22,
};

export const PLAYFUL_WIGGLE = {
  rotate: [0, -10, 10, -6, 4, 0],
  scale: [1, 1.12, 1.12, 1.06, 1],
  transition: { duration: 0.55, ease: 'easeInOut' },
};

export function Reveal({ children, delay = 0, className = '', y = 24 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ShimmerOverlay() {
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg]"
      animate={{ x: ['-120%', '220%'] }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        repeatDelay: 2.6,
        ease: 'easeInOut',
      }}
    />
  );
}
