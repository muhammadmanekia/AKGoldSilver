import type { Metadata } from "next";
import FaqContact from "@/components/home/FaqContact";
import PageHero from "@/components/pages/PageHero";
import WhoWeAre from "@/components/pages/WhoWeAre";
import { aboutHero } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "About | AK Gold & Silver | Carrollton, TX",
  description:
    "Sell your gold, jewelry & watches easily. Get honest valuations & cash same day. Contact us for a secure appraisal!",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero title={aboutHero.title} body={aboutHero.body} image="/images/page-about-hero.jpeg" />
      <WhoWeAre />
      <FaqContact />
    </main>
  );
}
