import { useEffect, useState } from 'react';

const FLOATING_ITEMS = [
  { id: 1, symbol: '🌸', left: '6%', top: '14%', size: '1.35rem', delay: '0s', duration: '7s' },
  { id: 2, symbol: '✨', left: '16%', top: '68%', size: '1.15rem', delay: '1.2s', duration: '6s' },
  { id: 3, symbol: '🎀', left: '88%', top: '18%', size: '1.4rem', delay: '0.6s', duration: '7.5s' },
  { id: 4, symbol: '⭐', left: '92%', top: '64%', size: '1.1rem', delay: '1.8s', duration: '6.5s' },
  { id: 5, symbol: '🌷', left: '76%', top: '82%', size: '1.3rem', delay: '0.9s', duration: '8s' },
  { id: 6, symbol: '💫', left: '28%', top: '84%', size: '1.2rem', delay: '2.2s', duration: '7.2s' },
  { id: 7, symbol: '🌼', left: '54%', top: '11%', size: '1.1rem', delay: '1.5s', duration: '8.4s' },
];

export default function AmbientBackdrop() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100, visible: false });

  useEffect(() => {
    const finePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: fine)').matches;

    if (!finePointer) return undefined;

    const handleMove = (event) => {
      setCursorPos({ x: event.clientX, y: event.clientY, visible: true });
    };
    const handleLeave = () => {
      setCursorPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <>
      <div className="floating-backdrop" aria-hidden="true">
        {FLOATING_ITEMS.map((item) => (
          <span
            key={item.id}
            className="floating-petal anim-float-slow"
            style={{
              left: item.left,
              top: item.top,
              fontSize: item.size,
              animationDelay: item.delay,
              animationDuration: item.duration,
            }}
          >
            {item.symbol}
          </span>
        ))}
      </div>

      {cursorPos.visible && (
        <div
          className="cursor-aura"
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
          }}
        />
      )}
    </>
  );
}
