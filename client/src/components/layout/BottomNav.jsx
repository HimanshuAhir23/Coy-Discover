import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/home', icon: 'home', label: 'Home' },
  { path: '/discover', icon: 'explore', label: 'Discover' },
  { path: '/matches', icon: 'favorite', label: 'Matches', badge: true },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 pb-safe bg-porcelain/90 backdrop-blur-xl shadow-[0_-1px_20px_rgba(0,0,0,0.05)] border-t border-border-subtle/40 md:hidden">
      <div className="flex justify-around items-center h-16 px-4">
        {navItems.map(({ path, icon, label, badge }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-0.5 min-w-[60px] min-h-[44px] transition-colors ${
                isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                  >
                    {icon}
                  </span>
                  {badge && (
                    <motion.span
                      className="absolute -top-0.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-porcelain"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>
                <span className={`text-[10px] font-semibold tracking-wide ${isActive ? 'text-primary' : ''}`}>
                  {label}
                </span>
                {/* Active indicator dot */}
                {isActive && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute -bottom-1 w-5 h-0.5 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
