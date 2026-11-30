import type { Metadata } from "next";
import FaqContact from "@/components/home/FaqContact";
import PolicyDoc from "@/components/pages/PolicyDoc";

export const metadata: Metadata = {
  title: "Privacy Policy | AK Gold & Silver | Carrollton, TX",
  description:
    "Learn how we protect your personal information. Review our data collection practices & user rights in our Privacy Policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PolicyDoc />
      <FaqContact />
    </main>
  );
}
