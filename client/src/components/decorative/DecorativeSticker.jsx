import { motion } from 'framer-motion';

/**
 * DecorativeSticker — Tasteful inline SVG illustrations.
 * No Unicode emojis — uses custom SVG art for each sticker type.
 * @param {string} type - 'sparkle' | 'envelope' | 'star' | 'flower' | 'arrow-heart' | 'cupid-bow'
 * @param {number} size - Size in px (default 32)
 * @param {string} className - Positioning classes
 * @param {boolean} animate - Whether to gently float
 */

const stickers = {
  sparkle: (size, color) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill={color} />
      <path d="M18 14L19 17L22 18L19 19L18 22L17 19L14 18L17 17L18 14Z" fill={color} opacity="0.6" />
    </svg>
  ),
  envelope: (size, color) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="5" width="20" height="14" rx="3" fill={color} opacity="0.3" />
      <path d="M2 7L12 13L22 7" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M9 11L12 13.5L15 11" stroke={color} strokeWidth="1" opacity="0.5" fill="none" />
      <circle cx="12" cy="10" r="1.5" fill={color} opacity="0.4" />
    </svg>
  ),
  star: (size, color) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6L12 2z" />
    </svg>
  ),
  flower: (size, color) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="3.5" fill={color} opacity="0.4" />
      <circle cx="8" cy="12" r="3.5" fill={color} opacity="0.3" />
      <circle cx="16" cy="12" r="3.5" fill={color} opacity="0.3" />
      <circle cx="10" cy="16" r="3.5" fill={color} opacity="0.35" />
      <circle cx="14" cy="16" r="3.5" fill={color} opacity="0.35" />
      <circle cx="12" cy="12" r="2.5" fill={color} opacity="0.7" />
    </svg>
  ),
  'arrow-heart': (size, color) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill={color} opacity="0.5" />
      <line x1="3" y1="17" x2="21" y2="5" stroke={color} strokeWidth="1.2" opacity="0.4" />
      <polygon points="21,5 18,4 19,7" fill={color} opacity="0.5" />
    </svg>
  ),
  balloon: (size, color) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 3.17 2.13 7.2 6.27 11.56.26.28.72.28.98 0C16.87 16.2 19 12.17 19 9c0-3.87-3.13-7-7-7z" fill={color} opacity="0.5" />
      <ellipse cx="12" cy="8" rx="2.5" ry="3.5" fill="white" opacity="0.2" />
      <line x1="12" y1="20" x2="12" y2="23" stroke={color} strokeWidth="0.8" opacity="0.4" />
      <path d="M10 23 Q12 21.5 14 23" stroke={color} strokeWidth="0.6" fill="none" opacity="0.4" />
    </svg>
  ),
};

export default function DecorativeSticker({
  type = 'sparkle',
  size = 32,
  color = 'rgba(174, 38, 58, 0.25)',
  className = '',
  animate = true,
  delay = 0,
}) {
  const StickerSVG = stickers[type] || stickers.sparkle;

  const content = (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      {StickerSVG(size, color)}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      animate={{
        y: [0, -6, 0, 4, 0],
        rotate: [0, 3, -2, 1, 0],
      }}
      transition={{
        duration: 5 + Math.random() * 3,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {StickerSVG(size, color)}
    </motion.div>
  );
}
