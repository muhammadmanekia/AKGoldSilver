import type { Metadata } from "next";
import FaqContact from "@/components/home/FaqContact";
import CheckInPost from "@/components/pages/CheckInPost";
import PageHero from "@/components/pages/PageHero";
import { recentWorkHero } from "@/lib/content/pages";

// Live title is just "check-ins" with no description; this title follows the site's pattern.
export const metadata: Metadata = {
  title: "Gold Exchange in Carrollton | AK Gold & Silver | Carrollton",
};

export default function GoldExchangeCheckInPage() {
  return (
    <main>
      <PageHero title={recentWorkHero.title} body={recentWorkHero.body} image="/images/page-work-hero.jpeg" />
      <CheckInPost />
      <FaqContact />
    </main>
  );
}
