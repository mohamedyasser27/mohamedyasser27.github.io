import { getCollection, type CollectionEntry } from "astro:content";

export type WorkEntry = CollectionEntry<"work">;

/** Published case studies (drafts excluded), in display order. */
export async function getPublishedWork(): Promise<WorkEntry[]> {
  const entries = await getCollection("work", ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** The case studies either side of `id` in display order. */
export function getAdjacentWork(
  list: WorkEntry[],
  id: string
): { previous?: WorkEntry; next?: WorkEntry } {
  const index = list.findIndex((entry) => entry.id === id);
  if (index === -1) return {};
  return { previous: list[index - 1], next: list[index + 1] };
}
