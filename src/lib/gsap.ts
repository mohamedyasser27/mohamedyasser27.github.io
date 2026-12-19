import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Viewport range for scroll-driven characters (top ÷ innerHeight). */
export const characterViewport = { start: 0.8, end: 0.25 } as const;

/** One sprite walk loop; keep in sync with `--character-step` in tokens.css. */
export const CHARACTER_STEP_MS = 500;
/** How long the nav walker slides between section links. */
export const CHARACTER_MOVE_MS = CHARACTER_STEP_MS;
/** How long walk cycles keep playing after scrolling stops. */
export const CHARACTER_SETTLE_MS = 150;
/** Stride frames while a row character crosses its track (shopper, courier). */
export const CHARACTER_CROSS_STEPS = 16;

/** How long each frame of a scene shows when it plays by itself, on case studies. */
export const SCENE_FRAME_MS = CHARACTER_STEP_MS / 2;
/** How long the courier takes to cross a case study's column. */
export const COURIER_CROSS_MS = 5000;
/** How long a key number counts up. */
export const COUNT_MS = 1200;

type ScrollBinding = {
  trigger: HTMLElement;
  onProgress: (progress: number) => void;
};

const scrollBindings: ScrollBinding[] = [];
let scrollListening = false;
let scrollQueued = false;

function characterProgress(element: HTMLElement) {
  const { start, end } = characterViewport;
  const position = element.getBoundingClientRect().top / window.innerHeight;
  return Math.min(1, Math.max(0, (start - position) / (start - end)));
}

function flushCharacterScroll() {
  scrollQueued = false;
  for (const { trigger, onProgress } of scrollBindings) {
    onProgress(characterProgress(trigger));
  }
}

function queueCharacterScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(flushCharacterScroll);
}

function ensureCharacterScrollListener() {
  if (scrollListening) return;
  scrollListening = true;
  window.addEventListener("scroll", queueCharacterScroll, { passive: true });
  window.addEventListener("resize", queueCharacterScroll);
  window
    .matchMedia("(prefers-reduced-motion: reduce)")
    .addEventListener("change", queueCharacterScroll);
}

/**
 * One shared scroll clock for every row character and scene so progress stays in lockstep
 * with the same viewport mapping.
 */
export function bindCharacterScroll(trigger: HTMLElement, onProgress: (progress: number) => void) {
  const binding: ScrollBinding = { trigger, onProgress };
  scrollBindings.push(binding);
  ensureCharacterScrollListener();
  onProgress(characterProgress(trigger));
  return () => {
    const index = scrollBindings.indexOf(binding);
    if (index >= 0) scrollBindings.splice(index, 1);
  };
}

/**
 * matchMedia with both motion preferences so setup runs for every visitor (not only
 * prefers-reduced-motion).
 */
export function characterMatchMedia(
  setup: (context: { reduceMotion: boolean }) => (() => void) | void
) {
  const mm = gsap.matchMedia();
  mm.add(
    {
      reduceMotion: "(prefers-reduced-motion: reduce)",
      motion: "(prefers-reduced-motion: no-preference)",
    },
    (context) => setup({ reduceMotion: Boolean(context.conditions?.reduceMotion) })
  );
  return mm;
}

export { gsap, ScrollTrigger };
