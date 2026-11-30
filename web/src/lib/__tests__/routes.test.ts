import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { cities, footer, hero, nav, serviceArea, services } from "../site";

// cities.ts imports "@/lib/site"; vitest has no alias config, so point it at the real module.
vi.mock("@/lib/site", async () => import("../site"));
const { citySlugs, findCity } = await import("../content/cities");

const appDir = path.resolve(__dirname, "../../app");

const hrefs = [
  ...nav.flatMap((n) => [n.href, ...(n.children?.map((c) => c.href) ?? [])]),
  ...services.map((s) => s.href),
  ...cities.map((c) => c.href),
  hero.primaryCta.href,
  serviceArea.cta.href,
  footer.privacy.href,
]
  .filter((h) => h.startsWith("/"))
  .map((h) => h.split(/[?#]/)[0]);

const cityPrefix = "/service-areas/";
const pageHrefs = [...new Set(hrefs.filter((h) => !h.startsWith(cityPrefix)))];
const cityHrefs = [...new Set(hrefs.filter((h) => h.startsWith(cityPrefix)))];

describe("internal links resolve", () => {
  it.each(pageHrefs)("%s has a page file", (href) => {
    const file = path.join(appDir, href === "/" ? "" : href, "page.tsx");
    expect(existsSync(file), `missing ${file}`).toBe(true);
  });

  it.each(cityHrefs)("%s maps to a known city", (href) => {
    const slug = decodeURIComponent(encodeURI(href.slice(cityPrefix.length)));
    expect(citySlugs).toContain(slug);
    expect(findCity(slug)).toBeDefined();
  });

  it("city hrefs and cities.ts slugs match exactly", () => {
    const fromSite = cityHrefs.map((h) => decodeURIComponent(h.slice(cityPrefix.length)));
    expect(fromSite).toHaveLength(10);
    expect(citySlugs).toHaveLength(10);
    expect([...fromSite].sort()).toEqual([...citySlugs].sort());
  });

  it("the dynamic city route exists", () => {
    expect(existsSync(path.join(appDir, "service-areas", "[city]", "page.tsx"))).toBe(true);
  });
});
