import { describe, expect, it } from "vitest";
import { cities, faqs, nav, services } from "../site";

describe("site data", () => {
  it("nav and service hrefs match the live site", () => {
    const hrefs = nav.flatMap((n) => [n.href, ...(n.children?.map((c) => c.href) ?? [])]);
    const real = hrefs.filter((h) => h !== "#");
    expect(real.sort()).toEqual(
      [
        "/",
        "/about",
        "/recent-work",
        "/contact",
        "/gold-jewelry",
        "/precious-metals---bullion",
        "/sterling-silver-sets",
        "/luxury-watches",
      ].sort(),
    );
    expect(services.map((s) => s.href)).toEqual([
      "/gold-jewelry",
      "/precious-metals---bullion",
      "/sterling-silver-sets",
      "/luxury-watches",
    ]);
  });

  it("has 10 cities and 6 FAQs", () => {
    expect(cities).toHaveLength(10);
    expect(faqs).toHaveLength(6);
  });
});
