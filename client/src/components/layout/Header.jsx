import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const pageTitles = {
  '/home': 'Home',
  '/discover': 'Discover',
  '/matches': 'Matches',
};

export default function Header() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Coy';

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-porcelain/85 backdrop-blur-xl pt-safe md:hidden border-b border-border-subtle/50">
      <div className="h-14 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-coral flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[14px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
          </div>
          <span className="text-lg font-bold tracking-tight text-on-surface">Coy</span>
        </div>
        <motion.span
          key={title}
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-semibold text-[15px] text-on-surface"
        >
          {title}
        </motion.span>
        <div className="flex items-center gap-1">
          <button className="w-9 h-9 flex items-center justify-center rounded-xl text-on-surface-variant hover:bg-surface-container transition-all">
            <span className="material-symbols-outlined text-[22px]">tune</span>
          </button>
        </div>
      </div>
    </header>
  );
}
