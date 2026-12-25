import { z } from "zod";
import { sectors, homeSectors, trackRecord, editorialPhotos, staff } from "@/data/site";
export const tables = [
  "news_articles",
  "projects",
  "sectors",
  "team_members",
  "site_headlines",
  "menu_items",
] as const;
export type ContentTable = (typeof tables)[number];
export type ContentRow = {
  id: string;
  payload: Record<string, any>;
  published: boolean;
  sort_order: number;
  updated_at?: string;
};
export type ContentData = Record<ContentTable, ContentRow[]>;
export const headlines = {
  hero: {
    title: "Export and Procurement Consultants",
    description:
      "Sahan Export have over 14 years of experience for delivering critical supplies to developing nations. We are experts in tendering and the completion of supply of contracts across the globe.",
    eyebrow: "Istanbul, Türkiye · Since 2012",
    image: editorialPhotos.heroPort,
  },
  about: { title: "About Us", description: "Export, Procurement & Supply from Istanbul, Türkiye" },
};
export function defaults(table: ContentTable, id: string): Record<string, any> {
  if (table === "sectors") {
    const sector = sectors.find((s) => s.slug === id);
    return sector ? { ...sector, ...homeSectors.find((s) => s.slug === id) } : {};
  }
  if (table === "projects") {
    const p = trackRecord[Number(id.replace("project-", ""))];
    return p ? { ...p, image: editorialPhotos[p.photo] } : {};
  }
  if (table === "team_members") return { ...staff[Number(id.replace("team-", ""))] };
  if (table === "site_headlines") return headlines[id as keyof typeof headlines] ?? {};
  return {};
}
export function hydrate(table: ContentTable, row: ContentRow): ContentRow {
  return { ...row, payload: { ...defaults(table, row.id), ...row.payload } };
}
const image = z
  .string()
  .max(2048)
  .refine(
    (v) =>
      !v ||
      v.startsWith("storage:") ||
      v.startsWith("/__l5e/assets-v1/") ||
      v.startsWith("/photos/") ||
      /^https:\/\//.test(v),
    "Use an HTTPS image URL or upload a photo",
  );
const title = z.string().trim().min(1).max(250);
export const payloadSchemas = {
  news_articles: z
    .object({
      title,
      description: z.string().max(1000),
      body: z.string().max(50000),
      date: z.string().max(30),
      image,
    })
    .passthrough(),
  projects: z
    .object({
      title,
      location: z.string().max(250),
      category: z.string().max(250),
      details: z.array(z.string().max(10000)).max(30),
      image,
    })
    .passthrough(),
  sectors: z
    .object({
      title,
      slug: z.string().regex(/^[a-z0-9-]+$/),
      summary: z.string().max(2000),
      intro: z.array(z.string().max(10000)).max(30),
      gallery: z.array(image).max(100),
      img: image,
      blocks: z
        .array(
          z.object({
            heading: z.string().max(500).optional(),
            text: z.string().max(10000).optional(),
            items: z.array(z.string().max(1000)).optional(),
          }),
        )
        .max(50)
        .optional(),
      cards: z
        .array(z.object({ title: z.string().max(500), img: image }))
        .max(100)
        .optional(),
    })
    .passthrough(),
  team_members: z
    .object({
      name: title,
      role: z.string().max(250),
      email: z.email(),
      phones: z.array(z.string().max(80)).max(10),
    })
    .passthrough(),
  site_headlines: z.object({ title, description: z.string().max(5000) }).passthrough(),
  menu_items: z
    .object({ label: title, path: z.string().max(250), parentId: z.string().max(100) })
    .passthrough(),
};
export function validateMenu(rows: ContentRow[], paths: string[]) {
  for (const row of rows) {
    const p = row.payload;
    if (p["path"] && !paths.includes(p["path"])) throw new Error("Choose an existing website page");
    let parent = p["parentId"];
    const seen = new Set([row.id]);
    while (parent) {
      if (seen.has(parent)) throw new Error("Menu groups cannot contain themselves");
      seen.add(parent);
      const found = rows.find((r) => r.id === parent);
      if (!found) throw new Error("Menu parent no longer exists");
      parent = found.payload["parentId"];
    }
    if (seen.size > 2) throw new Error("Use one dropdown level only");
  }
}

export function reorderRows(rows: ContentRow[], id: string, direction: number): ContentRow[] {
  const next = [...rows];
  const index = next.findIndex((row) => row.id === id);
  const other = next[index + direction];
  const current = next[index];
  if (!current || !other) return next;
  next[index] = other;
  next[index + direction] = current;
  return next.map((row, sort_order) => ({ ...row, sort_order }));
}
