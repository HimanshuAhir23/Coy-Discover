/**
 * RomanticBackground — Soft radial gradients and organic blob shapes.
 * Creates a warm, romantic atmosphere behind content.
 * @param {string} variant - 'default' | 'warm' | 'blush' | 'subtle'
 */
export default function RomanticBackground({ variant = 'default', className = '' }) {
  const configs = {
    default: {
      blobs: [
        { color: 'rgba(255, 218, 218, 0.25)', size: 320, top: '-5%', right: '-10%', blur: 80 },
        { color: 'rgba(255, 179, 181, 0.15)', size: 260, bottom: '10%', left: '-8%', blur: 70 },
        { color: 'rgba(255, 248, 242, 0.5)', size: 200, top: '40%', right: '20%', blur: 60 },
      ],
    },
    warm: {
      blobs: [
        { color: 'rgba(244, 91, 105, 0.08)', size: 400, top: '-15%', left: '-15%', blur: 100 },
        { color: 'rgba(255, 228, 230, 0.3)', size: 300, bottom: '-10%', right: '-10%', blur: 90 },
        { color: 'rgba(255, 218, 218, 0.15)', size: 180, top: '50%', left: '30%', blur: 60 },
      ],
    },
    blush: {
      blobs: [
        { color: 'rgba(174, 38, 58, 0.04)', size: 500, top: '-20%', right: '-20%', blur: 120 },
        { color: 'rgba(255, 179, 181, 0.12)', size: 350, bottom: '0%', left: '-5%', blur: 100 },
      ],
    },
    subtle: {
      blobs: [
        { color: 'rgba(255, 248, 242, 0.6)', size: 300, top: '10%', right: '-5%', blur: 80 },
        { color: 'rgba(255, 218, 218, 0.1)', size: 250, bottom: '20%', left: '10%', blur: 70 },
      ],
    },
  };

  const config = configs[variant] || configs.default;

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`} aria-hidden="true">
      {config.blobs.map((blob, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: blob.size,
            height: blob.size,
            backgroundColor: blob.color,
            filter: `blur(${blob.blur}px)`,
            top: blob.top,
            bottom: blob.bottom,
            left: blob.left,
            right: blob.right,
          }}
        />
      ))}
    </div>
  );
}
