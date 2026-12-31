import { useMemo } from 'react';

interface ConfettiBurstProps {
  triggerKey: number;
  count?: number;
}

const COLORS = ['#0284C7', '#059669', '#F59E0B', '#E11D48', '#4F46E5', '#FACC15'];

export function ConfettiBurst({ triggerKey, count = 26 }: ConfettiBurstProps) {
  const pieces = useMemo(() => {
    if (triggerKey === 0) return [];
    return Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 70 + Math.random() * 140;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist + 70;
      const rot = (Math.random() - 0.5) * 720;
      const color = COLORS[i % COLORS.length];
      const isStar = i % 3 === 0;
      const size = isStar ? 13 : 8 + Math.random() * 5;
      const delay = Math.random() * 80;
      return { id: `${triggerKey}-${i}`, tx, ty, rot, color, isStar, size, delay };
    });
  }, [triggerKey, count]);

  if (triggerKey === 0 || pieces.length === 0) return null;

  return (
    <div
      key={triggerKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div className="relative flex h-full w-full items-center justify-center">
        {pieces.map((p) => (
          <span
            key={p.id}
            className="animate-confetti absolute"
            style={
              {
                '--tx': `${p.tx.toFixed(1)}px`,
                '--ty': `${p.ty.toFixed(1)}px`,
                '--rot': `${p.rot.toFixed(0)}deg`,
                animationDelay: `${p.delay}ms`,
              } as React.CSSProperties
            }
          >
            {p.isStar ? (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <polygon points="12,2 15,9 22,9.5 16.5,14.5 18.2,21.5 12,17.8 5.8,21.5 7.5,14.5 2,9.5 9,9" />
              </svg>
            ) : (
              <span
                className="block rounded-sm"
                style={{
                  width: p.size,
                  height: p.size * 0.65,
                  backgroundColor: p.color,
                }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
