import { motion } from 'framer-motion';
import FloatingHearts from './FloatingHearts';
import DecorativeSticker from './DecorativeSticker';

/**
 * EmptyStateIllustration — Beautiful empty-state with floating hearts,
 * decorative stickers, gradient icon circle, and warm messaging.
 *
 * @param {string} icon - Material icon name
 * @param {string} title - Heading text
 * @param {string} subtitle - Body text
 * @param {React.ReactNode} action - Optional action button
 * @param {string} variant - 'discover' | 'matches' | 'home' | 'error'
 */
export default function EmptyStateIllustration({
  icon = 'favorite',
  title,
  subtitle,
  action,
  variant = 'matches',
}) {
  const iconStyles = {
    discover: 'from-coral/20 to-match-accent',
    matches: 'from-primary/15 to-primary-fixed/40',
    home: 'from-cream to-match-accent/40',
    error: 'from-error-container to-primary-fixed/20',
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[65vh] px-6 text-center">
      {/* Background decoration */}
      <FloatingHearts count={5} />

      {/* Corner stickers */}
      <DecorativeSticker type="sparkle" size={28} className="absolute top-12 right-8 md:right-16" color="rgba(244, 91, 105, 0.15)" delay={0.5} />
      <DecorativeSticker type="flower" size={24} className="absolute bottom-20 left-6 md:left-12" color="rgba(174, 38, 58, 0.12)" delay={1.2} />
      <DecorativeSticker type="star" size={18} className="absolute top-24 left-10 md:left-20" color="rgba(255, 179, 181, 0.25)" delay={2} />

      {/* Illustration */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
        className={`w-28 h-28 rounded-full bg-gradient-to-br ${iconStyles[variant]} flex items-center justify-center mb-6 shadow-[0_8px_32px_rgba(174,38,58,0.1)]`}
      >
        <span
          className="material-symbols-outlined text-[52px] text-primary/70"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {icon}
        </span>
      </motion.div>

      {/* Content */}
      <motion.h2
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-2xl md:text-[28px] font-bold text-charcoal tracking-tight mb-3"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-muted text-sm md:text-base max-w-xs leading-relaxed mb-8"
      >
        {subtitle}
      </motion.p>

      {action && (
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {action}
        </motion.div>
      )}
    </div>
  );
}
