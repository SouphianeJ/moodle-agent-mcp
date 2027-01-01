/**
 * Runs `draw` on a canvas about 30 times a second, while it is on the screen. Nothing runs, and the canvas stays hidden,
 * when the visitor asks for less motion. Returns the function that stops everything.
 */
export function play(canvas: HTMLCanvasElement, draw: (t: number) => void): () => void {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - last < 30) return;
    last = now;
    draw(now / 1000);
    canvas.dataset.playing = '';
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (calm.matches) delete canvas.dataset.playing;
    else if (visible) frame = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(canvas);
  calm.addEventListener('change', update);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    calm.removeEventListener('change', update);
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
