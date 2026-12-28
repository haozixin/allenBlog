/** Runs a looping canvas illustration. It only animates on screen, and respects reduced motion. */
interface Figure {
  /** Height divided by width. */
  aspect: number;
  /** Length of one loop in milliseconds. */
  duration: number;
  /** Called with the canvas size before the first draw and after every resize. */
  layout: (width: number, height: number) => void;
  /** Draws the state at `elapsed` ms. The end of the loop is the finished picture. */
  draw: (ctx: CanvasRenderingContext2D, elapsed: number) => void;
}

/** The design tokens the illustrations share. */
export function colors() {
  const css = getComputedStyle(document.documentElement);
  const token = (name: string) => css.getPropertyValue(name).trim();
  return { accent: token('--accent'), coral: token('--coral'), tissue: token('--tissue') };
}

export const FIGURE_FONT = "'Geist Mono Variable', ui-monospace, monospace";

/** Deterministic noise from 0 to 1, so a picture looks the same on every visit. */
export function grain(i: number, j: number) {
  const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export function playFigure(canvas: HTMLCanvasElement, { aspect, duration, layout, draw }: Figure) {
  const ctx = canvas.getContext('2d')!;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let frame = 0;
  let start = 0;

  function render(elapsed: number) {
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    draw(ctx, elapsed);
  }
  function tick(now: number) {
    start ||= now;
    render((now - start) % duration);
    frame = requestAnimationFrame(tick);
  }
  function play(visible: boolean) {
    cancelAnimationFrame(frame);
    if (still.matches) render(duration);
    else if (visible) frame = requestAnimationFrame(tick);
  }

  new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = width * aspect;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    layout(width, height);
    if (still.matches) render(duration);
  }).observe(canvas);
  new IntersectionObserver(([entry]) => play(entry!.isIntersecting)).observe(canvas);
  still.addEventListener('change', () => play(true));
}
