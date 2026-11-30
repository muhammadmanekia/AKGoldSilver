import type { Metadata } from "next";
import FaqContact from "@/components/home/FaqContact";
import PageHero from "@/components/pages/PageHero";
import WorkList from "@/components/pages/WorkList";
import { recentWorkHero } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Recent Work | AK Gold & Silver | Carrollton",
  description:
    "Sell your gold, silver & luxury watches easily. Get honest valuations & immediate payment. Contact us today!",
};

export default function RecentWorkPage() {
  return (
    <main>
      <PageHero title={recentWorkHero.title} body={recentWorkHero.body} image="/images/page-work-hero.jpeg" />
      <WorkList />
      <FaqContact />
    </main>
  );
}
