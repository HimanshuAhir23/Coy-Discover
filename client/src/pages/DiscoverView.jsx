import useFeed from '../hooks/useFeed';
import CardStack from '../components/discover/CardStack';
import SwipeControls from '../components/discover/SwipeControls';
import MatchModal from '../components/discover/MatchModal';
import EmptyFeed from '../components/discover/EmptyFeed';
import LoadingState from '../components/shared/LoadingState';
import ErrorState from '../components/shared/ErrorState';
import RomanticBackground from '../components/decorative/RomanticBackground';
import DecorativeSticker from '../components/decorative/DecorativeSticker';

export default function DiscoverView() {
  const {
    currentProfile,
    remaining,
    loading,
    error,
    isEmpty,
    swiping,
    matchResult,
    handleSwipe,
    dismissMatch,
    reload,
  } = useFeed();

  if (loading) return <LoadingState message="Finding people near you..." />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (isEmpty) return <EmptyFeed onReload={reload} />;

  return (
    <div className="relative flex flex-col w-full min-h-[calc(100vh-4rem)] md:min-h-screen overflow-hidden">
      <RomanticBackground variant="subtle" />

      {/* Decorative stickers — positioned carefully to avoid card overlap */}
      <DecorativeSticker type="sparkle" size={22} className="absolute top-4 right-4 md:top-8 md:right-12" color="rgba(244, 91, 105, 0.12)" delay={0.5} />
      <DecorativeSticker type="flower" size={18} className="absolute bottom-20 left-3 md:bottom-12 md:left-10" color="rgba(174, 38, 58, 0.08)" delay={2} />
      <DecorativeSticker type="star" size={14} className="absolute top-20 left-3 md:top-16 md:left-8" color="rgba(255, 179, 181, 0.2)" delay={1.5} />

      <div className="relative z-10 flex flex-col w-full px-4 md:px-8 max-w-xl mx-auto pb-6 flex-1">
        {/* Location bar */}
        <div className="flex items-center justify-between py-2.5 mb-1">
          <div className="flex flex-col min-w-0 pr-2">
            <div className="flex items-center gap-1.5 text-on-surface-variant text-[11px] font-medium">
              <span
                className="material-symbols-outlined text-[15px] text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                near_me
              </span>
              <span className="font-semibold text-on-surface">Indore</span>
              <span className="opacity-40">·</span>
              <span>5 km away</span>
            </div>
            <p className="text-[12px] text-muted truncate mt-0.5">
              Someone new might be closer than you think.
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <span className="px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-charcoal text-[11px] font-semibold flex items-center gap-1.5 border border-border-subtle/50 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
              {remaining} left
            </span>
          </div>
        </div>

        {/* Card stack — takes up main space */}
        <div className="flex-1 flex flex-col justify-center">
          <CardStack
            profile={currentProfile}
            onSwipe={handleSwipe}
            disabled={swiping}
          />
        </div>

        {/* Controls */}
        <SwipeControls
          onLike={() => handleSwipe('like')}
          onPass={() => handleSwipe('pass')}
          disabled={swiping || !currentProfile}
        />

        {/* Match modal */}
        <MatchModal match={matchResult} onDismiss={dismissMatch} />
      </div>
    </div>
  );
}
