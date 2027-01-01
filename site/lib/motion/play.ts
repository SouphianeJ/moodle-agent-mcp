import { isPaused, onPause, register } from './pause';

/**
 * Runs `draw` on a canvas `fps` times a second, while it is on the screen and the visitor has not paused the motion
 * (lib/motion/pause.ts). Nothing runs, and the canvas stays hidden, when the visitor asks for less motion. Returns the
 * function that stops everything.
 */
export function play(canvas: HTMLCanvasElement, draw: (t: number) => void, fps = 30): () => void {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 1000 / fps;
  let visible = false;
  let frame = 0;
  let timer = 0;
  let last = -Infinity;
  // One screen refresh asked for each image drawn, not one every refresh: an empty refresh still costs a whole rendering.
  // The timer wakes up just before the time of the next image, the refresh that follows draws it.
  const wait = () => {
    timer = window.setTimeout(() => (frame = requestAnimationFrame(tick)), last + interval - 4 - performance.now());
  };
  const tick = (now: number) => {
    // The time of the refresh can be that of the previous screen refresh: the clock says whether the image is due.
    if (performance.now() - last >= interval - 6) {
      last = performance.now();
      draw(now / 1000);
      canvas.dataset.playing = '';
    }
    wait();
  };
  const halt = () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
  };
  const update = () => {
    halt();
    if (calm.matches) delete canvas.dataset.playing;
    else if (visible && !isPaused()) frame = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(canvas);
  calm.addEventListener('change', update);
  const unlisten = onPause(update);
  const unregister = register();
  return () => {
    halt();
    observer.disconnect();
    calm.removeEventListener('change', update);
    unlisten();
    unregister();
  };
}

/** Gives the canvas the size it has on the screen, in device pixels, up to `max` pixels wide. */
export function fit(canvas: HTMLCanvasElement, max: number): [number, number] {
  const k = Math.min(devicePixelRatio, 2, max / Math.max(canvas.clientWidth, 1));
  const w = Math.round(canvas.clientWidth * k);
  const h = Math.round(canvas.clientHeight * k);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  return [w, h];
}
