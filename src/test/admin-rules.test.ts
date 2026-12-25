import { describe, it, expect } from "vitest";
import { defaults, validateMenu, payloadSchemas, type ContentRow } from "@/lib/content-model";
const row = (id: string, path: string, parentId = ""): ContentRow => ({
  id,
  payload: { label: id, path, parentId },
  published: true,
  sort_order: 0,
});
describe("Admin content rules", () => {
  it("allows menu links only to existing pages", () => {
    expect(() => validateMenu([row("news", "/news")], ["/news"])).not.toThrow();
    expect(() => validateMenu([row("invented", "/new-page")], ["/news"])).toThrow(
      "existing website page",
    );
  });
  it("allows dropdowns", () => {
    expect(() =>
      validateMenu([row("corporate", ""), row("news", "/news", "corporate")], ["/news"]),
    ).not.toThrow();
  });
  it("rejects self-nesting and cycles", () => {
    expect(() => validateMenu([row("news", "/news", "news")], ["/news"])).toThrow("themselves");
    expect(() => validateMenu([row("a", "", "b"), row("b", "", "a")], [])).toThrow("themselves");
  });
  it("rejects multiple dropdown levels", () => {
    expect(() =>
      validateMenu([row("a", ""), row("b", "", "a"), row("c", "/news", "b")], ["/news"]),
    ).toThrow("one dropdown level");
  });
  it("requires a real team contact email", () => {
    expect(
      payloadSchemas.team_members.safeParse({
        name: "Sahan staff",
        role: "Export",
        email: "not-email",
        phones: [],
      }).success,
    ).toBe(false);
  });
  it("rejects unsafe photo URLs", () => {
    expect(
      payloadSchemas.projects.safeParse({
        title: "Project",
        location: "Somalia",
        category: "Water",
        details: [],
        image: "javascript:alert(1)",
      }).success,
    ).toBe(false);
  });
});

describe("Imported photography", () => {
  it("allows a sector that uses supplied photos to be saved", () => {
    const sector = defaults("sectors", "agricultural-equipments");
    expect(sector["gallery"]).toContain("/photos/greenhouse-multispan.jpg");
    expect(payloadSchemas.sectors.safeParse(sector).success).toBe(true);
  });
  it("allows existing CDN asset photos", () => {
    expect(
      payloadSchemas.projects.safeParse({
        title: "Golis",
        location: "Bosaso",
        category: "Telecom",
        details: [],
        image: "/__l5e/assets-v1/imported/photo.jpg",
      }).success,
    ).toBe(true);
  });
});

import { reorderRows } from "@/lib/content-model";
describe("Content ordering", () => {
  it("moves an item one position and normalizes positions", () => {
    const result = reorderRows(
      [row("home", "/"), row("news", "/news"), row("contact", "/contact")],
      "news",
      -1,
    );
    expect(result.map((r) => r.id)).toEqual(["news", "home", "contact"]);
    expect(result.map((r) => r.sort_order)).toEqual([0, 1, 2]);
  });
});
