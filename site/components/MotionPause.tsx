'use client';

import { useEffect, useState } from 'react';
import { isPaused, onPause, setPaused } from '@/lib/motion/pause';
import { Pause, Play } from './Icons';

/**
 * Pauses and starts again every decorative animation of the page (WCAG 2.2.2, RGAA 13.8); the choice is kept for the next
 * pages. It sits in a corner of the animation, shows only once the animation can play, and never when the visitor asks for
 * less motion (globals.css).
 */
export function MotionPause({ label }: { label: string }) {
  const [paused, setState] = useState(false);
  useEffect(() => {
    const sync = () => setState(isPaused());
    sync();
    return onPause(sync);
  }, []);
  return (
    <button type="button" className="motion-btn" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={label} title={label}>
      {paused ? <Play /> : <Pause />}
    </button>
  );
}
