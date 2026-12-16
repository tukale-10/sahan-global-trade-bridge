import type { ContentRow } from "./content-model";

// Explicitly exclude drafts even if the caller supplies staff-visible rows.
export function findPublishedArticle(rows: ContentRow[], id: string) {
  return rows.find((row) => row.id === id && row.published);
}
