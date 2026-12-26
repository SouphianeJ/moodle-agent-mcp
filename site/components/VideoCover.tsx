'use client';

import { useRef, useState, useSyncExternalStore } from 'react';

const never = () => () => {};

/**
 * The cover of a demo video until it is played: the poster of the video, a real image of the session, left as it is, with one
 * large play button and the duration. Without JavaScript there is no cover: the native player shows as before.
 */
export function VideoCover({ label, time, children }: { label: string; time: string; children: React.ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [played, setPlayed] = useState(false);
  const ready = useSyncExternalStore(never, () => true, () => false);
  const play = () => {
    const video = frame.current?.querySelector('video');
    setPlayed(true);
    video?.focus();
    void video?.play();
  };
  return (
    <div className="demo-frame" ref={frame} onPlay={() => setPlayed(true)}>
      {children}
      {ready && !played ? (
        <button type="button" className="cover" onClick={play}>
          <span className="visually-hidden">{label} </span>
          <span className="cover-play">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
          <span className="cover-time">{time}</span>
        </button>
      ) : null}
    </div>
  );
}
