import { motion } from 'framer-motion';
import RomanticBackground from '../decorative/RomanticBackground';

export default function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[65vh] px-6">
      <RomanticBackground variant="subtle" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated heart loader */}
        <motion.div
          className="relative w-16 h-16 mb-5"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute inset-0 rounded-full border-[3px] border-match-accent" />
          <div className="absolute inset-0 rounded-full border-[3px] border-primary border-t-transparent border-r-transparent" />
        </motion.div>

        {/* Pulsing heart center */}
        <motion.div
          className="absolute top-[calc(50%-52px)]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <span
            className="material-symbols-outlined text-[20px] text-primary/50"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            favorite
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-muted text-sm font-medium"
        >
          {message}
        </motion.p>
      </div>
    </div>
  );
}
