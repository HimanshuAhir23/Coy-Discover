import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';
import { useCallback, useRef } from 'react';

const SWIPE_THRESHOLD = 100;
const SWIPE_VELOCITY = 500;

export default function ProfileCard({ profile, onSwipe, disabled }) {
  const controls = useAnimation();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-18, 0, 18]);
  const likeOpacity = useTransform(x, [0, 30, 100], [0, 0, 1]);
  const passOpacity = useTransform(x, [-100, -30, 0], [1, 0, 0]);
  const isDragging = useRef(false);

  const handleSwipeAction = useCallback(
    async (direction) => {
      if (disabled) return;
      const action = direction === 'right' ? 'like' : 'pass';
      const xTarget = direction === 'right' ? 500 : -500;
      const rotateTarget = direction === 'right' ? 18 : -18;

      await controls.start({
        x: xTarget,
        rotate: rotateTarget,
        opacity: 0,
        transition: { duration: 0.35, ease: 'easeOut' },
      });

      onSwipe(action);
    },
    [controls, onSwipe, disabled]
  );

  const handleDragEnd = useCallback(
    (_, info) => {
      isDragging.current = false;
      const { offset, velocity } = info;

      if (offset.x > SWIPE_THRESHOLD || velocity.x > SWIPE_VELOCITY) {
        handleSwipeAction('right');
      } else if (offset.x < -SWIPE_THRESHOLD || velocity.x < -SWIPE_VELOCITY) {
        handleSwipeAction('left');
      } else {
        controls.start({ x: 0, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 400, damping: 30 } });
      }
    },
    [controls, handleSwipeAction]
  );

  if (!profile) return null;

  const interests = Array.isArray(profile.interests) ? profile.interests : [];

  return (
    <motion.div
      className="absolute inset-0 w-full h-full rounded-[28px] md:rounded-[32px] overflow-hidden bg-white shadow-[0_16px_40px_rgba(27,28,28,0.12)] cursor-grab active:cursor-grabbing flex flex-col justify-between select-none touch-none"
      style={{ x, rotate }}
      animate={controls}
      drag={disabled ? false : 'x'}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragStart={() => { isDragging.current = true; }}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {/* Photo */}
      <img
        src={profile.photo}
        alt={profile.name}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      {/* Top badges */}
      <div className="relative z-10 p-4 bg-gradient-to-b from-black/55 via-black/20 to-transparent flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md shadow-sm">
            <span className="material-symbols-outlined text-[15px] text-emerald font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            <span className="text-[11px] font-semibold tracking-wide text-charcoal">Verified</span>
          </div>
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md text-white text-[11px] font-medium">
            <span className="material-symbols-outlined text-[14px]">photo_camera</span>
            <span>1</span>
          </div>
        </div>
      </div>

      {/* Like / Pass stamps */}
      <motion.div
        className="absolute top-20 left-6 z-20 px-4 py-1.5 rounded-xl bg-emerald text-white text-lg font-bold uppercase tracking-wider -rotate-12 shadow-lg pointer-events-none"
        style={{ opacity: likeOpacity }}
      >
        Like
      </motion.div>
      <motion.div
        className="absolute top-20 right-6 z-20 px-4 py-1.5 rounded-xl bg-primary text-white text-lg font-bold uppercase tracking-wider rotate-12 shadow-lg pointer-events-none"
        style={{ opacity: passOpacity }}
      >
        Pass
      </motion.div>

      {/* Bottom info */}
      <div className="relative z-10 px-5 pb-5 pt-20 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white flex flex-col gap-3">
        {/* Name & Age */}
        <div className="flex flex-col">
          <h2 className="text-2xl md:text-[28px] font-bold tracking-tight drop-shadow-sm">
            {profile.name}, {profile.age}
          </h2>
          <p className="text-xs font-semibold text-white/90 flex items-center gap-1.5 mt-0.5">
            <span className="material-symbols-outlined text-[16px] text-white/80">school</span>
            {profile.city}{profile.college ? ` · ${profile.college}` : ''}
          </p>
        </div>

        {/* Bio */}
        <p className="text-sm text-white/90 leading-snug line-clamp-2">
          "{profile.bio}"
        </p>

        {/* Interests */}
        {interests.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {interests.slice(0, 5).map((interest) => (
              <span
                key={interest}
                className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-medium tracking-wide"
              >
                {interest}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
