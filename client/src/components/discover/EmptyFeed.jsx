import EmptyStateIllustration from '../decorative/EmptyStateIllustration';

export default function EmptyFeed({ onReload }) {
  return (
    <EmptyStateIllustration
      icon="search_off"
      title="You've seen everyone!"
      subtitle="Love might be around the corner. Check back later for new people near you."
      variant="discover"
      action={
        onReload ? (
          <button
            onClick={onReload}
            className="px-7 py-3 rounded-full bg-gradient-to-r from-primary to-coral text-white font-semibold text-sm shadow-[0_8px_24px_rgba(174,38,58,0.3)] hover:shadow-[0_12px_32px_rgba(174,38,58,0.4)] transition-shadow"
          >
            Refresh Feed
          </button>
        ) : null
      }
    />
  );
}
