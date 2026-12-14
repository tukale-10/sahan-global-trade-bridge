import { describe, expect, it } from "vitest";
import { findPublishedArticle } from "@/lib/news";
import type { ContentRow } from "@/lib/content-model";
const article = (id: string, published: boolean): ContentRow => ({
  id,
  published,
  payload: { title: id },
  sort_order: 0,
});
describe("News article pages", () => {
  it("opens the published article matching its own address", () => {
    const rows = [article("first", true), article("second", true)];
    expect(findPublishedArticle(rows, "second")).toEqual(rows[1]);
  });
  it("does not expose draft articles at their address", () => {
    expect(findPublishedArticle([article("draft", false)], "draft")).toBeUndefined();
  });
  it("returns no article for an unknown address", () => {
    expect(findPublishedArticle([article("first", true)], "missing")).toBeUndefined();
  });
});
