import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import FaqContact from "@/components/home/FaqContact";

export const metadata: Metadata = {
  title: "Contact | AK Gold & Silver | Carrollton",
  description:
    "Contact AK Gold & Silver in Carrollton, TX for a private, no-obligation appraisal of gold jewelry, precious metals, sterling silver, bullion, or luxury watches.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <FaqContact />
    </main>
  );
}
