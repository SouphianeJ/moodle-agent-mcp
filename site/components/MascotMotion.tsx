'use client';

import { useEffect, useRef } from 'react';
import type { Box, PoseName } from '@/lib/motion/engine';
import { MotionPause } from './MotionPause';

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
 * over it, and the image alone shows without WebGL, without JavaScript, or when the visitor asks for less motion. Two
 * canvases: the sparkles of the halo (2D) under the pose, drawn by WebGL straight in its own canvas (no copy, no read back).
 */
export function MascotMotion({ pose, className, pause }: { pose: string; className: string; pause: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pose3d = useRef<HTMLCanvasElement>(null);
  const src = `/brand/magicmood/mascot-${pose}-3d.avif`;
  useEffect(() => {
    const el = canvas.current;
    const gl = pose3d.current;
    const g = el?.getContext('2d');
    if (!el || !gl || !g || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop = () => {};
    let gone = false;
    void (async () => {
      const [{ createStage, halo }, { fit, play }] = await Promise.all([import('@/lib/motion/engine'), import('@/lib/motion/play')]);
      const { name, frame: f } = poses[pose];
      const stage = createStage(gl);
      const puppet = await stage.load(name, src, `/brand/magicmood/motion/mask-${name}.png`, f);
      if (gone) return;
      const view: Box = [-f[0] / f[2], -f[1] / f[3], 1 / f[2], 1 / f[3]];
      // The pose moves slowly: 24 images a second are enough.
      stop = play(
        el,
        (t) => {
          const [w, h] = fit(el, 800);
          g.clearRect(0, 0, w, h);
          halo(g, [f[0] * w, f[1] * h], f[2] * w, t);
          stage.draw(puppet, w, h, t, view);
        },
        24,
      );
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
      <canvas ref={pose3d} aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={640} height={640} />
      <MotionPause label={pause} />
    </span>
  );
}
