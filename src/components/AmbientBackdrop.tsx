import type { UniverseId } from '../types/game';

interface AmbientBackdropProps {
  theme: 'hub' | UniverseId;
}

const MOTES = [
  { left: '8%', size: 4, delay: '0s', duration: '14s' },
  { left: '19%', size: 3, delay: '3s', duration: '18s' },
  { left: '31%', size: 5, delay: '6s', duration: '16s' },
  { left: '44%', size: 3, delay: '1.5s', duration: '20s' },
  { left: '57%', size: 4, delay: '4.5s', duration: '15s' },
  { left: '68%', size: 3, delay: '8s', duration: '17s' },
  { left: '79%', size: 5, delay: '2s', duration: '19s' },
  { left: '91%', size: 3, delay: '5.5s', duration: '14s' },
  { left: '25%', size: 2, delay: '9s', duration: '21s' },
  { left: '63%', size: 2, delay: '11s', duration: '22s' },
];

export function AmbientBackdrop({ theme }: AmbientBackdropProps) {
  const color =
    theme === 'alchemists'
      ? 'rgba(232, 184, 78, 0.45)'
      : theme === 'sector83'
        ? 'rgba(66, 200, 190, 0.4)'
        : theme === 'monnaie'
          ? 'rgba(218, 56, 82, 0.36)'
          : 'rgba(212, 172, 92, 0.32)';

  const beamGradient =
    theme === 'alchemists'
      ? 'radial-gradient(ellipse 65% 40% at 50% 0%, rgba(201,158,68,0.14) 0%, transparent 70%)'
      : theme === 'sector83'
        ? 'radial-gradient(ellipse 65% 40% at 80% 0%, rgba(47,163,154,0.14) 0%, transparent 70%)'
        : theme === 'monnaie'
          ? 'linear-gradient(125deg, rgba(196,30,58,0.14) 0%, transparent 45%, rgba(196,30,58,0.06) 100%)'
          : 'radial-gradient(ellipse 70% 42% at 50% 0%, rgba(200,155,60,0.12) 0%, transparent 72%)';

  return (
    <div
      className="ambient-layer"
      aria-hidden="true"
      style={{ background: beamGradient }}
    >
      {MOTES.map((m, idx) => (
        <span
          key={idx}
          className="ambient-mote"
          style={{
            left: m.left,
            width: `${m.size}px`,
            height: `${m.size}px`,
            backgroundColor: color,
            boxShadow: `0 0 ${m.size * 3}px ${color}`,
            animationDelay: m.delay,
            animationDuration: m.duration,
          }}
        />
      ))}
    </div>
  );
}
