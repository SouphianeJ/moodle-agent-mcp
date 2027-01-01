'use client';

import { useEffect, useRef } from 'react';
import stars from '@/data/hero-stars.json';
import type { Star } from '@/lib/motion/engine';

/** Sparkles over the scene of the home page (the character itself stays still). Decorative: see lib/motion. */
export function HeroSparkles() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const g = el?.getContext('2d');
    if (!el || !g || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop = () => {};
    let gone = false;
    void Promise.all([import('@/lib/motion/engine'), import('@/lib/motion/play')]).then(([{ heroSparkles }, { fit, play }]) => {
      if (gone) return;
      stop = play(el, (t) => {
        const [w, h] = fit(el, 1600);
        const scene = h > w ? 'hero-mobile' : 'hero-desktop';
        g.clearRect(0, 0, w, h);
        heroSparkles(g, scene, [0, 0, w, h], t, stars[scene] as Star[], { still: true });
      });
    });
    return () => {
      gone = true;
      stop();
    };
  }, []);
  return (
    <div className="hero-sparkles" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
