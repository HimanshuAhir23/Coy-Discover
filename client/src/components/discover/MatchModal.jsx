import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FloatingHearts from '../decorative/FloatingHearts';

export default function MatchModal({ match, onDismiss }) {
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {match && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onDismiss}
        >
          {/* Backdrop with romantic gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-black/50 via-primary/20 to-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Floating hearts in background */}
          <FloatingHearts count={10} />

          {/* Modal card */}
          <motion.div
            className="relative z-10 bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-[0_24px_80px_rgba(174,38,58,0.2)] overflow-hidden"
            initial={{ scale: 0.6, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.6, y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top decorative gradient */}
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-match-accent/40 to-transparent pointer-events-none" />

            {/* Celebration hearts */}
            <motion.div
              className="relative z-10 flex items-center justify-center gap-2 mb-2"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.span
                className="text-3xl"
                animate={{ rotate: [-10, 10, -10], y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💕
              </motion.span>
              <motion.span
                className="text-4xl"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🎉
              </motion.span>
              <motion.span
                className="text-3xl"
                animate={{ rotate: [10, -10, 10], y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              >
                💕
              </motion.span>
            </motion.div>

            <motion.h2
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative z-10 text-3xl font-bold bg-gradient-to-r from-primary to-coral bg-clip-text text-transparent tracking-tight mb-2"
            >
              It's a Match!
            </motion.h2>

            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="relative z-10 text-muted text-sm mb-6"
            >
              You and <span className="font-semibold text-charcoal">{match.name}</span> have liked each other.
            </motion.p>

            {/* Match profile photo */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.25, type: 'spring', stiffness: 300, damping: 20 }}
              className="relative z-10 flex flex-col items-center gap-3 mb-8"
            >
              <div className="relative">
                <img
                  src={match.photo}
                  alt={match.name}
                  className="w-28 h-28 rounded-full object-cover ring-4 ring-match-accent shadow-[0_8px_32px_rgba(174,38,58,0.15)]"
                />
                <motion.div
                  className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-coral flex items-center justify-center shadow-md"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="material-symbols-outlined text-[16px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                </motion.div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-charcoal">
                  {match.name}, {match.age}
                </h3>
                <p className="text-muted text-xs flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-[12px]">location_on</span>
                  {match.city}{match.college ? ` · ${match.college}` : ''}
                </p>
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="relative z-10 flex flex-col gap-3"
            >
              <button
                onClick={() => { onDismiss(); navigate('/matches'); }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-primary to-coral text-white font-semibold text-sm shadow-[0_8px_24px_rgba(174,38,58,0.3)] hover:shadow-[0_12px_32px_rgba(174,38,58,0.4)] transition-shadow"
              >
                View Matches
              </button>
              <button
                onClick={onDismiss}
                className="w-full py-3.5 rounded-full bg-cream text-charcoal font-semibold text-sm border border-border-subtle hover:bg-blush transition-colors"
              >
                Continue Discovering
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
