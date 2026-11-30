import RomanticBackground from './RomanticBackground';

/**
 * PageContainer — Wraps page content with consistent padding, max-width,
 * and an optional romantic background gradient.
 */
export default function PageContainer({
  children,
  background = 'default',
  className = '',
  maxWidth = 'max-w-2xl',
}) {
  return (
    <div className={`relative flex flex-col w-full min-h-[calc(100vh-4rem)] md:min-h-screen ${className}`}>
      <RomanticBackground variant={background} />
      <div className={`relative z-10 flex flex-col w-full px-4 md:px-8 ${maxWidth} mx-auto pb-8`}>
        {children}
      </div>
    </div>
  );
}
