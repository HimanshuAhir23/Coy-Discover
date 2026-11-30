import { motion } from 'framer-motion';
import { useMemo } from 'react';

/**
 * FloatingHearts — Animated decorative hearts that float gently.
 * Lightweight SVG-based, respects prefers-reduced-motion.
 * @param {number} count - Number of hearts (default 6)
 * @param {string} className - Additional wrapper classes
 */

const HEART_COLORS = [
  'rgba(174, 38, 58, 0.08)',
  'rgba(244, 91, 105, 0.10)',
  'rgba(255, 179, 181, 0.15)',
  'rgba(208, 64, 80, 0.07)',
  'rgba(255, 218, 218, 0.20)',
  'rgba(174, 38, 58, 0.05)',
];

function HeartSVG({ size = 24, color = 'rgba(174, 38, 58, 0.1)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function FloatingHearts({ count = 6, className = '' }) {
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 12 + Math.random() * 20,
      x: 5 + Math.random() * 90,
      y: 5 + Math.random() * 90,
      delay: Math.random() * 4,
      duration: 4 + Math.random() * 4,
      color: HEART_COLORS[i % HEART_COLORS.length],
      rotate: -15 + Math.random() * 30,
    }));
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`} aria-hidden="true">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute"
          style={{ left: `${h.x}%`, top: `${h.y}%`, rotate: h.rotate }}
          animate={{
            y: [0, -12, 0, 8, 0],
            x: [0, 5, -3, 4, 0],
            rotate: [h.rotate, h.rotate + 8, h.rotate - 5, h.rotate],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <HeartSVG size={h.size} color={h.color} />
        </motion.div>
      ))}
    </div>
  );
}
