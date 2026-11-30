import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import DecorativeSticker from '../decorative/DecorativeSticker';

const navItems = [
  { path: '/home', icon: 'home', label: 'Home' },
  { path: '/discover', icon: 'explore', label: 'Discover' },
  { path: '/matches', icon: 'favorite', label: 'Matches', badge: true },
];

function CoyLogo({ size = 'text-2xl' }) {
  return (
    <div className="flex items-center gap-2.5 px-1">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-coral flex items-center justify-center shadow-[0_4px_12px_rgba(174,38,58,0.2)]">
        <span className="material-symbols-outlined text-[20px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
      </div>
      <span className={`${size} font-bold tracking-tight text-on-surface`}>Coy</span>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-[280px] md:flex-col md:fixed md:inset-y-0 z-40 bg-porcelain/95 backdrop-blur-xl justify-between border-r border-border-subtle overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary-fixed/15 blur-[60px]" />
        <div className="absolute bottom-20 -left-10 w-32 h-32 rounded-full bg-match-accent/20 blur-[50px]" />
        <DecorativeSticker type="sparkle" size={16} className="absolute top-[55%] right-5" color="rgba(174, 38, 58, 0.08)" delay={1} />
        <DecorativeSticker type="flower" size={14} className="absolute top-[72%] left-6" color="rgba(255, 179, 181, 0.15)" delay={2.5} />
      </div>

      <div className="relative z-10 flex flex-col gap-6 p-6">
        {/* Brand */}
        <CoyLogo />

        {/* Navigation */}
        <nav className="flex flex-col gap-1.5 mt-3">
          {navItems.map(({ path, icon, label, badge }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary/10 to-match-accent/40 text-primary font-semibold shadow-[0_2px_12px_rgba(174,38,58,0.08)]'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3.5">
                    <span
                      className="material-symbols-outlined text-[22px]"
                      style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                    >
                      {icon}
                    </span>
                    <span className="text-[14px] font-semibold tracking-wide">{label}</span>
                  </div>
                  {badge && (
                    <motion.span
                      className="w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-porcelain"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Discover prompt card */}
        <div className="mt-2 p-4 rounded-2xl bg-gradient-to-br from-cream to-blush border border-border-subtle/60">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-[18px] text-coral" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <span className="text-xs font-bold text-charcoal tracking-wide">Tip of the day</span>
          </div>
          <p className="text-[12px] text-muted leading-relaxed">
            Be genuine in your bio — authentic profiles get 3x more matches!
          </p>
        </div>
      </div>

      {/* Profile Section */}
      <div className="relative z-10 p-4">
        <div className="flex items-center justify-between p-3 rounded-2xl bg-white/70 backdrop-blur-sm border border-border-subtle/50 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-coral flex items-center justify-center text-sm font-bold text-white shadow-sm">
              K
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-on-surface">Kabir</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
                <span className="text-[11px] font-medium text-emerald">Active Now</span>
              </div>
            </div>
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all">
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export { CoyLogo };
