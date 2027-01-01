/**
 * The pause of the decorative motion (WCAG 2.2.2): one switch for every animation of the page, kept in localStorage (no
 * cookie) for the next pages. The button (components/MotionPause.tsx) shows while an animation is on the page: play()
 * counts them in the `data-motion` attribute of the root.
 */
const KEY = 'motion';
const EVENT = 'motion-pause';
let memory = false;

export function isPaused(): boolean {
  try {
    return localStorage.getItem(KEY) === 'paused';
  } catch {
    return memory;
  }
}

export function setPaused(paused: boolean) {
  memory = paused;
  try {
    if (paused) localStorage.setItem(KEY, 'paused');
    else localStorage.removeItem(KEY);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function onPause(listener: () => void): () => void {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

let count = 0;

/** An animation comes into the page: the button shows. Returns the function that takes it out. */
export function register(): () => void {
  count++;
  document.documentElement.dataset.motion = '';
  let done = false;
  return () => {
    if (done) return;
    done = true;
    if (--count === 0) delete document.documentElement.dataset.motion;
  };
}
