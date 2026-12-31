import { describe, expect, it } from "vitest";
import { pagePaths, type PageKey } from "@/lib/editorial-content";
import { pageMetadata } from "@/lib/metadata";

const pages = Object.keys(pagePaths) as PageKey[];

describe.each(["en", "ja"] as const)("%s search text", (locale) => {
  const all = pages.map((page) => {
    const { title, description } = pageMetadata(locale, page);
    return { title: (title as { absolute: string }).absolute, description };
  });
  it("names BitLabs and stays short enough to show in full", () => {
    const [titleMax, descriptionMax] = locale === "en" ? [60, 160] : [38, 100];
    for (const { title, description } of all) {
      expect(title).toMatch(/ \| BitLabs$/);
      expect(title.length).toBeLessThanOrEqual(titleMax);
      expect(description).toContain("BitLabs");
      expect(description!.length).toBeLessThanOrEqual(descriptionMax);
    }
  });
  it("is different on every page", () => {
    expect(new Set(all.map((x) => x.title)).size).toBe(pages.length);
    expect(new Set(all.map((x) => x.description)).size).toBe(pages.length);
  });
});
