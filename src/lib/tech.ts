import * as simpleIcons from "simple-icons";
import { otherTech, stack, type StackItem } from "../data/site";

export interface Tech {
  /** One line saying what it is. Missing when the name isn't in site.ts. */
  description?: string;
  /** SVG path on a 24×24 viewBox, or null when the brand has no Simple Icons entry. */
  path: string | null;
  /** Brand colour per theme. */
  light: string;
  dark: string;
}

const known = new Map<string, StackItem>(
  [...stack.flatMap((group) => group.items), ...otherTech].map((item) => [item.name, item])
);

/** "React 19" → "React", "Tailwind v4" → "Tailwind". */
const withoutVersion = (name: string) => name.replace(/\s+v?\d+(\.\d+)*$/, "");

/** Description, icon and colours for a technology name, with or without a trailing version. */
export function getTech(name: string): Tech {
  const item = known.get(name) ?? known.get(withoutVersion(name));
  // `icon` is typed as a real export name, so this lookup can't miss.
  const icon = item?.icon ? simpleIcons[item.icon] : null;
  const base = icon ? `#${icon.hex}` : "currentColor";
  return {
    description: item?.description,
    path: icon?.path ?? null,
    light: item?.light ?? base,
    dark: item?.dark ?? base,
  };
}
