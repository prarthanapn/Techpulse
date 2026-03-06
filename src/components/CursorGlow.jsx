'use client';

import { useEffect } from 'react';

export default function CursorGlow() {
  useEffect(() => {
    let raf = 0;
    const update = (event) => {
      const { clientX, clientY } = event;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--cursor-x', `${clientX}px`);
        document.documentElement.style.setProperty('--cursor-y', `${clientY}px`);
      });
    };

    window.addEventListener('mousemove', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', update);
    };
  }, []);

  return <div className="cursor-glow-layer" aria-hidden="true" />;
}
