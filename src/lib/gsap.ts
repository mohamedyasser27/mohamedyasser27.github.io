import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Scroll range for row characters and scenes (formerly trackScrollProgress). */
export const characterScroll = {
  start: "top 80%",
  end: "top 25%",
} as const;

export { gsap, ScrollTrigger };
