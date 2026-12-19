import type { SceneSheet } from "../components/characters/SceneCharacter.astro";

/** The character scene shown under a case study's number, by entry id. */
export const workScenes: Partial<Record<string, SceneSheet>> = {
  "dashboard-from-an-empty-directory": "folder",
  "the-product-with-the-least-room-for-error": "laser",
  "one-feature-postgres-to-pixels": "pipeline",
  "working-inside-someone-elses-codebase": "tower",
  "tools-nobody-asked-me-to-build": "workbench",
  "os-store": "laptop-fix",
};
