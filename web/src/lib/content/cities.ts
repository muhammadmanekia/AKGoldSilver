import { cities } from "@/lib/site";

export const citySlugs = cities.map((c) => c.href.replace("/service-areas/", ""));

export function findCity(slug: string) {
  return cities.find((c) => c.href === `/service-areas/${slug}`);
}

// Only these three hero lines differ by city on the live site; the rest of the page is the home body.
export function cityHero(name: string) {
  return {
    eyebrow: `Trusted Gold Wholesale Dealer of ${name}, TX`,
    title: `Top Gold & Jewelry Exchange Services In ${name}, TX.`,
    body: `, providing the best gold & jewelry exchange services in ${name}, TX and the surrounding area.`,
  };
}
