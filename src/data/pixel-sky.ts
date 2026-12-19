/** Pixel maps and star positions for the page background (PixelSky.astro). */

export const clouds = [
  [
    "........####..........",
    "......########..###...",
    "...##################.",
    ".####################.",
    "######################",
    ".####################.",
  ],
  [
    ".....###........",
    "...#######.###..",
    ".##############.",
    "################",
    ".##############.",
  ],
  [
    "..........#####.............",
    ".......##########..####.....",
    "....####################....",
    "..#########################.",
    "############################",
    "############################",
    ".##########################.",
  ],
];

/** Heads down and to the left; the keys fade from head (h) to tail (f). */
export const shootingStar = ["........ff", "......ff..", "....tt....", "..tt......", "hh........"];

/** Surface (m) and craters (c). */
export const moon = [
  ".....mmmmmm.....",
  "...mmmmmmmmmm...",
  "..mmmccmmmmmmm..",
  ".mmmccccmmmmmmm.",
  ".mmmccccmmmmccm.",
  "mmmmmccmmmmmccmm",
  "mmmmmmmmmmmmmmmm",
  "mmmmmmmmmmmmmmmm",
  "mmccmmmmcccmmmmm",
  "mmccmmmcccccmmmm",
  "mmmmmmmcccccmmmm",
  ".mmmmmmmcccmmmm.",
  ".mmmmmmmmmmmmmm.",
  "..mmmccmmmmmmm..",
  "...mmmmmmmmmm...",
  ".....mmmmmm.....",
];

/** Dome (d), hull (h), and two sets of lights that blink in turn (a, b). */
export const alienShip = [
  "......ddddd......",
  ".....ddddddd.....",
  "....ddddddddd....",
  "..hhhhhhhhhhhhh..",
  "hhahhhbhhhahhhbhh",
  "..hhhhhhhhhhhhh..",
  ".....hhhhhhh.....",
];

/** Small repeatable random generator, so every build draws the same sky. */
const random = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** One star per cell of a grid, so a layer is scattered without clumps. */
const starPath = (seed: number, cells: number, cellSize: number, big: boolean) => {
  const next = random(seed);
  let path = "";
  for (let row = 0; row < cells; row++) {
    for (let column = 0; column < cells; column++) {
      const x = column * cellSize + 1 + Math.floor(next() * (cellSize - 3));
      const y = row * cellSize + 1 + Math.floor(next() * (cellSize - 3));
      path += big
        ? `M${x} ${y}h1v1h-1zM${x - 1} ${y + 1}h3v1h-3zM${x} ${y + 2}h1v1h-1z`
        : `M${x} ${y}h1v1h-1z`;
    }
  }
  return path;
};

/**
 * Star layers, in art pixels. Each repeats at a different size, so the pattern as a whole
 * never visibly repeats.
 */
export const starLayers = [
  { seed: 7, cells: 3, cellSize: 97, big: false },
  { seed: 23, cells: 3, cellSize: 113, big: false },
  { seed: 61, cells: 3, cellSize: 131, big: false },
  { seed: 101, cells: 2, cellSize: 211, big: true },
].map(({ seed, cells, cellSize, big }) => ({
  size: cells * cellSize,
  path: starPath(seed, cells, cellSize, big),
  big,
}));
