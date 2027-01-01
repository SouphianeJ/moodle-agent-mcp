'use client';

import { useEffect, useRef } from 'react';
import stars from '@/data/hero-stars.json';
import type { Star } from '@/lib/motion/engine';
import { MotionPause } from './MotionPause';

/** The words of the hero, line by line for the title and the text, whole boxes for the rest (and the pause button). */
const LINES = '.hero-copy h1, .hero-copy .lead';
const BOXES = '.hero-copy .eyebrow, .hero-copy .btn, .hero-copy .facts li, .motion-btn';
/** The margin kept clear around the words, then the distance over which a sparkle fades, in CSS pixels. */
const CLEAR = 10;
const FADE = 24;

/**
 * Sparkles over the scene of the home page (the character itself stays still). Decorative: see lib/motion. No sparkle
 * touches the text: each one fades as it nears a box of words and is gone before it reaches it, at any width (the scene
 * runs under the text on a phone). The pause button sits in a corner of the section.
 */
export function HeroSparkles({ pause }: { pause: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const g = el?.getContext('2d');
    const hero = el?.closest('section');
    if (!el || !g || !hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop = () => {};
    let gone = false;
    /** The boxes of words, in pixels of the canvas, margin included: left, top, right, bottom. */
    let boxes: number[][] = [];
    let fade = FADE;
    let size = [0, 0];
    let dirty = true;
    const resized = new ResizeObserver(() => {
      dirty = true;
    });
    resized.observe(hero);
    void document.fonts.ready.then(() => {
      dirty = true;
    });
    const measure = (w: number, h: number) => {
      const frame = el.getBoundingClientRect();
      if (!frame.width) return;
      const k = w / frame.width;
      const rects: DOMRect[] = [];
      hero.querySelectorAll(BOXES).forEach((e) => rects.push(e.getBoundingClientRect()));
      hero.querySelectorAll(LINES).forEach((e) => {
        const range = document.createRange();
        range.selectNodeContents(e);
        rects.push(...range.getClientRects());
      });
      const at = (x: number, y: number) => [(x - frame.left) * k, (y - frame.top) * k];
      boxes = rects
        .filter((r) => r.width && r.height)
        .map((r) => [...at(r.left - CLEAR, r.top - CLEAR), ...at(r.right + CLEAR, r.bottom + CLEAR)]);
      fade = FADE * k;
      size = [w, h];
    };
    /** From 0, when the square of the sparkle touches a box, to 1, when it is FADE pixels away from all of them. */
    const clear = ([x, y]: [number, number], r: number) => {
      let near = fade;
      for (const [left, top, right, bottom] of boxes) {
        const dx = Math.max(left - x - r, x - r - right, 0);
        const dy = Math.max(top - y - r, y - r - bottom, 0);
        near = Math.min(near, Math.hypot(dx, dy));
        if (!near) return 0;
      }
      const u = near / fade;
      return u * u * (3 - 2 * u);
    };
    void Promise.all([import('@/lib/motion/engine'), import('@/lib/motion/play')]).then(([{ heroSparkles }, { fit, play }]) => {
      if (gone) return;
      stop = play(el, (t) => {
        const [w, h] = fit(el, 1600);
        if (dirty || size[0] !== w || size[1] !== h) {
          dirty = false;
          measure(w, h);
        }
        const scene = h > w ? 'hero-mobile' : 'hero-desktop';
        g.clearRect(0, 0, w, h);
        heroSparkles(g, scene, [0, 0, w, h], t, stars[scene] as Star[], { still: true, clear });
      });
    });
    return () => {
      gone = true;
      stop();
      resized.disconnect();
    };
  }, []);
  return (
    <>
      <div className="hero-sparkles" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <MotionPause label={pause} />
    </>
  );
}
