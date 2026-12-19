/** Where an element's top is in the viewport (0 top, 1 bottom) at progress 0 and 1. */
const START = 0.8;
const END = 0.25;

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Calls `onChange` with how far `element` has travelled up the viewport, from 0 (just in
 * view) to 1 (well up the screen): once right away, then as the page scrolls or resizes.
 */
export function trackScrollProgress(element: HTMLElement, onChange: (progress: number) => void) {
  let queued = false;

  const update = () => {
    queued = false;
    const position = element.getBoundingClientRect().top / window.innerHeight;
    onChange(Math.min(1, Math.max(0, (START - position) / (START - END))));
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", queue);
  update();
}
