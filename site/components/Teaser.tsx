'use client';

import { useEffect, useRef, useState } from 'react';
import { isPaused } from '@/lib/motion/pause';
import { Pause, Play } from './Icons';

/** Under this width the portrait teaser plays; the same query is in globals.css (.teaser). */
const PHONE = '(max-width: 640px)';

/**
 * The teaser of the home page, without sound: landscape on a computer, portrait on a phone. Nothing but its poster loads
 * before it comes into view; it starts when half of it is visible and stops out of view, never by itself when the visitor
 * asks for less motion or paused the animations of the site (lib/motion/pause.ts). The button plays and pauses it
 * (WCAG 2.2.2); the words of the teaser are in the page, under it.
 */
export function Teaser({ lang, play, pause, words }: { lang: 'fr' | 'en'; play: string; pause: string; words: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  // Paused by the visitor: it stays so until they press the button again.
  const held = useRef(false);

  // WebM (VP9) where the browser reads it, MP4 (H.264) otherwise; the portrait file on a phone.
  const source = () => {
    const ext = video.current?.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
    return `/teaser/teaser-${lang}-${window.matchMedia(PHONE).matches ? '9x16' : '16x9'}.${ext}`;
  };
  const start = () => {
    const v = video.current;
    if (!v) return;
    const src = source();
    if (!v.src.endsWith(src)) {
      v.src = src;
    }
    setStarted(true);
    v.play().catch(() => setPlaying(false));
  };

  useEffect(() => {
    const v = video.current;
    const b = box.current;
    if (!v || !b) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (still.matches || isPaused()) held.current = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !held.current) start();
        else if (!entry.isIntersecting && !v.paused) v.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(b);
    // From landscape to portrait (a phone turned, a window resized): the other file, from the same second.
    const phone = window.matchMedia(PHONE);
    const swap = () => {
      if (!v.src) return;
      const at = v.currentTime;
      const was = !v.paused;
      v.src = source();
      v.addEventListener('loadedmetadata', () => (v.currentTime = at), { once: true });
      if (was) v.play().catch(() => setPlaying(false));
    };
    phone.addEventListener('change', swap);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', swap);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (playing) {
      held.current = true;
      v.pause();
    } else {
      held.current = false;
      start();
    }
  };

  return (
    <div className="teaser" ref={box}>
      {/* The poster, until the video plays: one file only, the portrait one on a phone. */}
      {started ? null : (
        <picture>
          <source media={PHONE} srcSet={`/teaser/teaser-${lang}-9x16.poster.webp`} width={720} height={1280} />
          <img src={`/teaser/teaser-${lang}-16x9.poster.webp`} alt="" width={1280} height={720} />
        </picture>
      )}
      <video
        ref={video}
        muted
        playsInline
        loop
        preload="none"
        aria-label={words}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        hidden={!started}
      />
      <button type="button" className="teaser-btn" onClick={toggle}>
        {playing ? <Pause /> : <Play />}
        {playing ? pause : play}
      </button>
    </div>
  );
}
