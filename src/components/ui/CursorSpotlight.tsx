import { useEffect, useRef } from 'react';

// Luz âmbar que acompanha o cursor em toda a área do painel.
// Escreve --x/--y em CSS var pra evitar re-render por movimento.

export default function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      if (raf.current !== null) return;
      raf.current = requestAnimationFrame(() => {
        el.style.setProperty('--x', `${e.clientX}px`);
        el.style.setProperty('--y', `${e.clientY}px`);
        el.style.setProperty('--opacity', '1');
        raf.current = null;
      });
    };

    const onLeave = () => {
      el.style.setProperty('--opacity', '0');
    };

    window.addEventListener('pointermove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] mix-blend-screen"
      style={{
        opacity: 'var(--opacity, 0)',
        transition: 'opacity 300ms ease',
        background:
          'radial-gradient(280px circle at var(--x, -100px) var(--y, -100px), rgba(248, 167, 26, 0.07), rgba(248, 167, 26, 0.02) 45%, transparent 70%)',
      }}
    />
  );
}
