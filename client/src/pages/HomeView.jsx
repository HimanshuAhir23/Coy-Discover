import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import FloatingHearts from '../components/decorative/FloatingHearts';
import RomanticBackground from '../components/decorative/RomanticBackground';
import DecorativeSticker from '../components/decorative/DecorativeSticker';

export default function HomeView() {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col min-h-[calc(100vh-4rem)] md:min-h-screen overflow-hidden">
      <RomanticBackground variant="warm" />
      <FloatingHearts count={8} />

      {/* Corner decorations */}
      <DecorativeSticker type="sparkle" size={36} className="absolute top-8 right-6 md:right-16" color="rgba(244, 91, 105, 0.12)" delay={0} />
      <DecorativeSticker type="flower" size={28} className="absolute top-32 left-4 md:left-12" color="rgba(174, 38, 58, 0.1)" delay={1} />
      <DecorativeSticker type="balloon" size={30} className="absolute bottom-32 right-10 md:right-24" color="rgba(255, 179, 181, 0.2)" delay={2} />
      <DecorativeSticker type="star" size={20} className="absolute bottom-48 left-8" color="rgba(244, 91, 105, 0.15)" delay={1.5} />
      <DecorativeSticker type="envelope" size={26} className="absolute top-[55%] right-6 md:right-20" color="rgba(174, 38, 58, 0.1)" delay={3} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 text-center">
        {/* Welcome illustration */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mb-8"
        >
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/15 via-match-accent/50 to-cream flex items-center justify-center shadow-[0_12px_40px_rgba(174,38,58,0.1)]">
            <span
              className="material-symbols-outlined text-[60px] text-primary/70"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              favorite
            </span>
          </div>
          {/* Orbiting sparkle */}
          <motion.div
            className="absolute -top-2 -right-2"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <DecorativeSticker type="sparkle" size={22} color="rgba(244, 91, 105, 0.3)" animate={false} />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight mb-3"
        >
          Welcome to <span className="text-primary">Coy</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-muted text-sm md:text-base max-w-sm leading-relaxed mb-10"
        >
          Where meaningful connections begin with a simple, genuine gesture. Your story is waiting to be written.
        </motion.p>

        {/* Feature cards */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md w-full mb-8"
        >
          <div className="p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-border-subtle/50 shadow-[0_4px_16px_rgba(0,0,0,0.03)] text-left">
            <div className="w-10 h-10 rounded-xl bg-match-accent/60 flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[20px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
            </div>
            <h3 className="text-sm font-bold text-charcoal mb-1">Discover</h3>
            <p className="text-xs text-muted leading-relaxed">Swipe through profiles and find people who share your interests.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/70 backdrop-blur-sm border border-border-subtle/50 shadow-[0_4px_16px_rgba(0,0,0,0.03)] text-left">
            <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[20px] text-coral" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
            </div>
            <h3 className="text-sm font-bold text-charcoal mb-1">Privacy First</h3>
            <p className="text-xs text-muted leading-relaxed">Likes are secret until they're mutual. Your heart is safe here.</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/discover')}
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-primary to-coral text-white font-semibold text-sm shadow-[0_8px_28px_rgba(174,38,58,0.3)] hover:shadow-[0_12px_36px_rgba(174,38,58,0.4)] transition-shadow"
        >
          Start Discovering
        </motion.button>
      </div>
    </div>
  );
}
