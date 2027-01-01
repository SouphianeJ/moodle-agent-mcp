'use client';

import { useEffect, useRef } from 'react';
import type { Box, PoseName } from '@/lib/motion/engine';

/** The served images are square and hold the 16/9 source slightly enlarged: this is where its middle square falls. */
const frame = (k: number, x: number, y: number): Box => [(x + k * 280) / 640, y / 640, k * 1.125, k * 1.125];
const poses: Record<string, { name: PoseName; frame: Box }> = {
  salue: { name: 'hello', frame: frame(0.5054, 0.3, 137.2) },
  reflechit: { name: 'thinking', frame: frame(0.503, 0, 138.9) },
  loupe: { name: 'magnifier', frame: frame(0.504, 0, 138) },
  securite: { name: 'security', frame: frame(0.5028, 0, 139) },
};

/**
 * A 3D pose of the mascot that breathes, blinks and moves (lib/motion). The image stays in the page: the animation is drawn
 * over it, and the image alone shows without WebGL, without JavaScript, or when the visitor asks for less motion.
 */
export function MascotMotion({ pose, className }: { pose: string; className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const src = `/brand/magicmood/mascot-${pose}-3d.avif`;
  useEffect(() => {
    const el = canvas.current;
    const g = el?.getContext('2d');
    if (!el || !g || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop = () => {};
    let gone = false;
    void (async () => {
      const [{ createStage, halo }, { fit, play }] = await Promise.all([import('@/lib/motion/engine'), import('@/lib/motion/play')]);
      const { name, frame: f } = poses[pose];
      const stage = createStage();
      const puppet = await stage.load(name, src, `/brand/magicmood/motion/mask-${name}.png`, f);
      if (gone) return;
      const view: Box = [-f[0] / f[2], -f[1] / f[3], 1 / f[2], 1 / f[3]];
      stop = play(el, (t) => {
        const [w, h] = fit(el, 800);
        g.clearRect(0, 0, w, h);
        halo(g, [f[0] * w, f[1] * h], f[2] * w, t);
        g.drawImage(stage.draw(puppet, w, h, t, view), 0, 0);
      });
    })().catch(() => {
      // No WebGL: the image stays.
    });
    return () => {
      gone = true;
      stop();
    };
  }, [pose, src]);
  return (
    <span className={`motion ${className}`}>
      <canvas ref={canvas} aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={640} height={640} />
    </span>
  );
}
