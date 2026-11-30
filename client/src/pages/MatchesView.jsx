import { motion } from 'framer-motion';
import useMatches from '../hooks/useMatches';
import LoadingState from '../components/shared/LoadingState';
import ErrorState from '../components/shared/ErrorState';
import EmptyStateIllustration from '../components/decorative/EmptyStateIllustration';
import RomanticBackground from '../components/decorative/RomanticBackground';
import FloatingHearts from '../components/decorative/FloatingHearts';
import DecorativeSticker from '../components/decorative/DecorativeSticker';

export default function MatchesView() {
  const { matches, total, loading, error, reload } = useMatches();

  if (loading) return <LoadingState message="Loading your matches..." />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  if (total === 0) {
    return (
      <EmptyStateIllustration
        icon="favorite"
        title="Your story is still unfolding"
        subtitle="When you and someone else both like each other, they'll appear here. Keep discovering — love might be around the corner."
        variant="matches"
        action={
          <a
            href="/discover"
            className="inline-flex px-6 py-3 rounded-full bg-gradient-to-r from-primary to-coral text-white font-semibold text-sm shadow-[0_8px_24px_rgba(174,38,58,0.3)] hover:shadow-[0_12px_32px_rgba(174,38,58,0.4)] transition-shadow"
          >
            Discover People
          </a>
        }
      />
    );
  }

  return (
    <div className="relative flex flex-col w-full min-h-[calc(100vh-4rem)] md:min-h-screen overflow-hidden">
      <RomanticBackground variant="blush" />
      <FloatingHearts count={4} />
      <DecorativeSticker type="sparkle" size={20} className="absolute top-6 right-6 md:right-16" color="rgba(244, 91, 105, 0.12)" delay={0.5} />
      <DecorativeSticker type="arrow-heart" size={24} className="absolute bottom-24 left-4 md:left-12" color="rgba(174, 38, 58, 0.1)" delay={2} />

      <div className="relative z-10 flex flex-col w-full px-4 md:px-8 max-w-3xl mx-auto pb-8">
        {/* Header */}
        <div className="py-5 flex items-end justify-between">
          <div>
            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-2xl md:text-3xl font-bold text-charcoal tracking-tight"
            >
              Your Matches
            </motion.h1>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-muted text-sm mt-1"
            >
              {total} mutual {total === 1 ? 'connection' : 'connections'}
            </motion.p>
          </div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-match-accent/60 border border-primary/10"
          >
            <span className="material-symbols-outlined text-[16px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            <span className="text-xs font-bold text-primary">{total}</span>
          </motion.div>
        </div>

        {/* Match grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
          {matches.map((match, index) => (
            <motion.div
              key={match.id}
              initial={{ y: 20, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05, type: 'spring', stiffness: 300, damping: 25 }}
              whileHover={{ y: -4, shadow: '0 12px 40px rgba(174,38,58,0.12)' }}
              className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(184,150,137,0.08),0_2px_8px_rgba(37,37,37,0.04)] border border-border-subtle/70 hover:border-primary/20 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={match.profile.photo}
                  alt={match.profile.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {/* Match badge */}
                <div className="absolute top-3 left-3">
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/85 backdrop-blur-sm shadow-sm">
                    <span className="material-symbols-outlined text-[12px] text-emerald" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    <span className="text-[9px] font-bold text-charcoal tracking-wide">MATCH</span>
                  </div>
                </div>

                {/* Profile info */}
                <div className="absolute bottom-0 inset-x-0 p-3">
                  <h3 className="text-white font-bold text-base drop-shadow-sm">
                    {match.profile.name}, {match.profile.age}
                  </h3>
                  <p className="text-white/80 text-[11px] font-medium flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[12px]">location_on</span>
                    {match.profile.city}
                  </p>
                </div>
              </div>

              {/* Bottom section */}
              <div className="p-3 bg-gradient-to-b from-white to-cream/30">
                <p className="text-charcoal text-[11px] leading-relaxed line-clamp-2 mb-2.5">
                  {match.profile.bio}
                </p>
                {Array.isArray(match.profile.interests) && match.profile.interests.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {match.profile.interests.slice(0, 3).map((interest) => (
                      <span
                        key={interest}
                        className="px-2 py-0.5 rounded-full bg-match-accent/70 text-primary text-[9px] font-bold tracking-wide"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
