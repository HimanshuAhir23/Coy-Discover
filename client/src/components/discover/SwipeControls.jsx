import { motion } from 'framer-motion';

export default function SwipeControls({ onLike, onPass, disabled }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 mt-5 mb-2">
      <div className="flex items-center justify-center gap-5 sm:gap-7">
        {/* Pass Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          onClick={onPass}
          disabled={disabled}
          className="w-[56px] h-[56px] rounded-full bg-white text-muted shadow-[0_6px_24px_rgba(0,0,0,0.07)] hover:text-primary hover:shadow-[0_8px_28px_rgba(0,0,0,0.1)] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed border border-border-subtle/80 group"
          aria-label="Pass on profile"
        >
          <span className="material-symbols-outlined text-[26px] group-hover:text-primary transition-colors">close</span>
        </motion.button>

        {/* Like Button — larger with ambient glow */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          onClick={onLike}
          disabled={disabled}
          className="w-[68px] h-[68px] rounded-full bg-gradient-to-br from-primary to-coral text-white shadow-[0_10px_32px_rgba(174,38,58,0.35)] hover:shadow-[0_14px_40px_rgba(244,91,105,0.45)] flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed animate-pulse-glow"
          aria-label="Like profile"
        >
          <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
        </motion.button>
      </div>

      {/* Hint text */}
      <div className="flex items-center gap-2 text-muted/70 text-[11px] font-medium">
        <span className="material-symbols-outlined text-[13px]">swipe</span>
        <span>Swipe right to like · Swipe left to pass</span>
      </div>
    </div>
  );
}
