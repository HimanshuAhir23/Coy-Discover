import ProfileCard from './ProfileCard';

export default function CardStack({ profile, onSwipe, disabled }) {
  return (
    <div className="relative w-full aspect-[3/4.6] sm:aspect-[3/4.3] select-none my-1">
      {/* Background stack peek cards */}
      <div className="absolute inset-x-2.5 -bottom-2 top-2 rounded-[28px] bg-surface-container-high opacity-60 scale-[0.97] shadow-sm pointer-events-none -rotate-1 transition-transform" />
      <div className="absolute inset-x-1 -bottom-1 top-1 rounded-[28px] bg-surface-container opacity-85 scale-[0.985] shadow-sm pointer-events-none rotate-[0.5deg] transition-transform" />

      {/* Active card */}
      <ProfileCard
        key={profile?.id}
        profile={profile}
        onSwipe={onSwipe}
        disabled={disabled}
      />
    </div>
  );
}
