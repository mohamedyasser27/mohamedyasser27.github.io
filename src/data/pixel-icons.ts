/*
  Pixel maps for the small controls, one character per pixel ("." is transparent).
  Drawn at --pixel per pixel.
*/

/** 7×7: two sheets, for the copy button. */
export const copyIcon = [
  "#####..",
  "#...#..",
  "#.#####",
  "#.#...#",
  "###...#",
  "..#...#",
  "..#####",
];

/** 27×12: "COPIED" bubble, its tail pointing down at the button. # outline and ink, o fill. */
export const copiedBubble = [
  ".#########################.",
  "#ooooooooooooooooooooooooo#",
  "#o###o###o###o###o###o##oo#",
  "#o#ooo#o#o#o#oo#oo#ooo#o#o#",
  "#o#ooo#o#o###oo#oo##oo#o#o#",
  "#o#ooo#o#o#oooo#oo#ooo#o#o#",
  "#o###o###o#ooo###o###o##oo#",
  "#ooooooooooooooooooooooooo#",
  ".###########ooo###########.",
  "...........#ooo#...........",
  "............#o#............",
  ".............#.............",
];

/** Four 11×11 frames, sun to moon, for the theme toggle. */
const sunToMoon = [
  [
    ".....#.....",
    ".#.......#.",
    "...#####...",
    "..#######..",
    "..#######..",
    "#.#######.#",
    "..#######..",
    "..#######..",
    "...#####...",
    ".#.......#.",
    ".....#.....",
  ],
  [
    "...........",
    "....###....",
    "..#######..",
    "..#######..",
    ".#########.",
    ".#########.",
    ".#########.",
    "..#######..",
    "..#######..",
    "....###....",
    "...........",
  ],
  [
    "...........",
    "....##.....",
    "..####.....",
    "..####.....",
    ".######....",
    ".#######.#.",
    ".#########.",
    "..#######..",
    "..#######..",
    "....###....",
    "...........",
  ],
  [
    "...........",
    "....##.....",
    "..###......",
    "..###......",
    ".###.......",
    ".####......",
    ".#####..##.",
    "..#######..",
    "..#######..",
    "....###....",
    "...........",
  ],
];

/** The frames side by side: 44×11. */
export const themeStrip = Array.from({ length: 11 }, (_, y) =>
  sunToMoon.map((frame) => frame[y]).join("")
);
