/**
 * Turns a pixel map (one string per row, one character per pixel, "." for transparent) into
 * one SVG path per colour key, merging each row's runs of the same key.
 */
export const toPaths = (rows: string[]): [key: string, d: string][] => {
  const paths = new Map<string, string>();
  rows.forEach((row, y) => {
    for (const { 0: run, index: x } of row.matchAll(/([^.])\1*/g)) {
      const key = run.charAt(0);
      paths.set(key, `${paths.get(key) ?? ""}M${x} ${y}h${run.length}v1h-${run.length}z`);
    }
  });
  return [...paths];
};
