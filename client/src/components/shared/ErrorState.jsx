import EmptyStateIllustration from '../decorative/EmptyStateIllustration';

export default function ErrorState({ message, onRetry }) {
  return (
    <EmptyStateIllustration
      icon="cloud_off"
      title="Something went wrong"
      subtitle={message || 'An unexpected error occurred. Please try again.'}
      variant="error"
      action={
        onRetry ? (
          <button
            onClick={onRetry}
            className="px-7 py-3 rounded-full bg-gradient-to-r from-primary to-coral text-white font-semibold text-sm shadow-[0_8px_24px_rgba(174,38,58,0.3)] hover:shadow-[0_12px_32px_rgba(174,38,58,0.4)] transition-shadow"
          >
            Try Again
          </button>
        ) : null
      }
    />
  );
}
