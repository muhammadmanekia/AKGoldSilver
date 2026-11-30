import Image from "next/image";
import Link from "next/link";
import { PhoneSolidIcon, PinSolidIcon } from "@/components/home/icons";
import { contact, hero } from "@/lib/site";

const copy = {
  eyebrow: hero.eyebrow,
  title: "Contact Us",
  // First sentence is verbatim from the live page; the rest is a paraphrase (live copy was not captured in full).
  body: "Have gold jewelry, precious metals, sterling silver, bullion, or a luxury watch you'd like to have appraised? Contact us to schedule a private, no-obligation appraisal at our Carrollton and Highland Village locations.",
};

export default function ContactHero() {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-black px-5 py-[100px] md:px-10">
      <Image src={hero.image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(9,9,9,.85) 0%, rgba(9,9,9,.55) 50%, rgba(9,9,9,.2) 100%)" }}
      />
      <div className="relative w-full max-w-[720px]">
        <p className="font-heading text-[18px] font-normal text-gold">{copy.eyebrow}</p>
        <h1 className="mt-4 font-heading text-[46px] font-semibold leading-[1.2] text-cream">{copy.title}</h1>
        <p className="mt-6 max-w-[575px] text-[18px] leading-[27px] text-cream">{copy.body}</p>
        <p className="mt-6 flex items-center gap-3 text-[16px] font-medium text-cream">
          <PinSolidIcon className="h-6 w-6 shrink-0 text-gold" />
          {hero.serving}
        </p>
        <div className="mt-6 flex flex-col gap-3 md:flex-row">
          <Link
            href={hero.primaryCta.href}
            className="flex h-[45px] w-full items-center justify-center rounded-card bg-gold text-[16px] font-medium text-dark-text md:w-[310px]"
          >
            {hero.primaryCta.label}
          </Link>
          <a
            href={contact.phoneHref}
            className="flex h-[45px] w-full items-center justify-center gap-3 rounded-card bg-cream text-[16px] font-medium text-dark-text md:w-[310px]"
          >
            <PhoneSolidIcon className="h-5 w-5 text-black" />
            {hero.callCta}
          </a>
        </div>
      </div>
    </section>
  );
}
